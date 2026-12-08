import React, { useEffect, useRef, useState } from 'react';
import {
  IconSparkles,
  IconX,
  IconSend,
  IconDownload,
  IconShieldLock,
  IconWifi,
  IconTrash,
  IconRefresh,
} from '@tabler/icons-react';
import styles from './AskDereckChat.module.css';
import { useLanguage } from '../../i18n/LanguageContext';
import { buildSystemPrompt } from './knowledgeBase';
import type { WorkerRequest, WorkerResponse } from './llmWorker';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

type ModelState = 'idle' | 'confirming' | 'loading' | 'ready' | 'error';

function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return '';
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(0)} MB`;
}

interface AskDereckChatProps {
  isOpen: boolean;
  onClose: () => void;
}

const AskDereckChat: React.FC<AskDereckChatProps> = ({ isOpen, onClose }) => {
  const { language, t } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [pendingQuestion, setPendingQuestion] = useState<string | null>(null);

  const [modelState, setModelState] = useState<ModelState>('idle');
  const [device, setDevice] = useState<'webgpu' | 'wasm' | null>(null);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloadStatusText, setDownloadStatusText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const workerRef = useRef<Worker | null>(null);
  const activeAssistantIdRef = useRef<string | null>(null);
  const pendingAfterLoadRef = useRef<string | null>(null);
  const messagesRef = useRef<ChatMessage[]>(messages);
  const languageRef = useRef(language);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    languageRef.current = language;
  }, [language]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, modelState, downloadProgress, isGenerating, isOpen]);

  useEffect(() => {
    return () => {
      workerRef.current?.terminate();
      workerRef.current = null;
    };
  }, []);

  const dispatchGeneration = (questionText: string, historySnapshot: ChatMessage[]) => {
    const worker = workerRef.current;
    if (!worker) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: questionText,
    };
    const assistantId = `a-${Date.now() + 1}`;
    const assistantPlaceholder: ChatMessage = {
      id: assistantId,
      role: 'assistant',
      content: '',
    };

    activeAssistantIdRef.current = assistantId;
    setMessages((prev) => [...prev, userMsg, assistantPlaceholder]);
    setIsGenerating(true);
    setErrorMessage(null);

    const systemPrompt = buildSystemPrompt(questionText, languageRef.current);
    // Include up to the last 4 turns of conversation for natural follow-ups without bloating context
    const recentHistory = historySnapshot.slice(-4).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    const payload: WorkerRequest = {
      type: 'generate',
      id: assistantId,
      messages: [
        { role: 'system', content: systemPrompt },
        ...recentHistory,
        { role: 'user', content: questionText },
      ],
    };

    worker.postMessage(payload);
  };

  const initWorkerAndLoad = (queuedQuestion: string) => {
    setModelState('loading');
    setDownloadProgress(0);
    setDownloadStatusText(t.chat.initializingModel);
    setErrorMessage(null);
    pendingAfterLoadRef.current = queuedQuestion;

    if (!workerRef.current) {
      const worker = new Worker(new URL('./llmWorker.ts', import.meta.url), {
        type: 'module',
      });

      worker.addEventListener('message', (event: MessageEvent<WorkerResponse>) => {
        const msg = event.data;

        if (msg.type === 'progress') {
          if (typeof msg.progress === 'number') {
            setDownloadProgress(msg.progress);
          }
          if (msg.loaded && msg.total) {
            setDownloadStatusText(`${formatBytes(msg.loaded)} / ${formatBytes(msg.total)}`);
          } else if (msg.file) {
            setDownloadStatusText(msg.file);
          }
        } else if (msg.type === 'ready') {
          setModelState('ready');
          setDevice(msg.device);
          setDownloadProgress(100);
          const nextQ = pendingAfterLoadRef.current;
          pendingAfterLoadRef.current = null;
          if (nextQ) {
            dispatchGeneration(nextQ, messagesRef.current);
          }
        } else if (msg.type === 'token') {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === msg.id ? { ...m, content: m.content + msg.token } : m
            )
          );
        } else if (msg.type === 'done') {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === msg.id && msg.fullText ? { ...m, content: msg.fullText } : m
            )
          );
          setIsGenerating(false);
          activeAssistantIdRef.current = null;
        } else if (msg.type === 'error') {
          setIsGenerating(false);
          setErrorMessage(msg.message || t.chat.errorGeneric);
          if (!msg.id) {
            setModelState('error');
          } else {
            // Remove empty assistant bubble on generation error
            setMessages((prev) => prev.filter((m) => m.id !== msg.id || m.content.trim() !== ''));
          }
        }
      });

      worker.addEventListener('error', (err) => {
        setIsGenerating(false);
        setModelState('error');
        setErrorMessage(err.message || t.chat.errorGeneric);
      });

      workerRef.current = worker;
    }

    workerRef.current.postMessage({ type: 'load' } satisfies WorkerRequest);
  };

  const handleSubmitQuestion = (rawQuestion: string) => {
    const trimmed = rawQuestion.trim();
    if (!trimmed || isGenerating || modelState === 'loading') return;

    setInput('');

    if (modelState === 'ready') {
      dispatchGeneration(trimmed, messages);
      return;
    }

    // Prompt user before downloading model weights
    setPendingQuestion(trimmed);
    setModelState('confirming');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSubmitQuestion(input);
  };

  const handleConfirmDownload = () => {
    if (!pendingQuestion) return;
    const questionToRun = pendingQuestion;
    setPendingQuestion(null);
    initWorkerAndLoad(questionToRun);
  };

  const handleCancelDownload = () => {
    if (pendingQuestion) {
      setInput(pendingQuestion);
    }
    setPendingQuestion(null);
    setModelState('idle');
  };

  const handleClearChat = () => {
    if (isGenerating) return;
    setMessages([]);
    setErrorMessage(null);
  };

  const handleRetry = () => {
    workerRef.current?.terminate();
    workerRef.current = null;
    setErrorMessage(null);
    setModelState('idle');
  };

  if (!isOpen) {
    return null;
  }

  return (
    <>
      <div className={styles.mobileBackdrop} onClick={onClose} aria-hidden="true" />
      <div className={styles.chatPanel} role="dialog" aria-label={t.chat.title}>
      <div className={styles.header}>
        <div className={styles.headerInfo}>
          <div className={styles.avatarBadge}>
            <IconSparkles size={18} />
          </div>
          <div className={styles.headerTitles}>
            <span className={styles.headerTitle}>{t.chat.title}</span>
            <span className={styles.headerSubtitle}>
              {modelState === 'ready' ? (
                <>
                  <span className={styles.statusDot} />
                  {t.chat.readyBadge} ({device === 'webgpu' ? 'WebGPU' : 'WASM'})
                </>
              ) : (
                t.chat.subtitle
              )}
            </span>
          </div>
        </div>
        <div className={styles.headerActions}>
          {messages.length > 0 && (
            <button
              type="button"
              className={styles.iconBtn}
              onClick={handleClearChat}
              title={t.chat.clearChat}
              aria-label={t.chat.clearChat}
            >
              <IconTrash size={17} />
            </button>
          )}
          <button
            type="button"
            className={styles.iconBtn}
            onClick={onClose}
            title={t.chat.close}
            aria-label={t.chat.close}
          >
            <IconX size={18} />
          </button>
        </div>
      </div>

      <div className={styles.messagesArea}>
        <div className={`${styles.messageRow} ${styles.assistantRow}`}>
          <div className={`${styles.bubble} ${styles.assistantBubble}`}>{t.chat.welcome}</div>
        </div>

        {messages.length === 0 && modelState === 'idle' && (
          <div className={styles.starterList}>
            {t.chat.starterQuestions.map((q) => (
              <button
                key={q}
                type="button"
                className={styles.starterChip}
                onClick={() => handleSubmitQuestion(q)}
              >
                {q}
              </button>
            ))}
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`${styles.messageRow} ${
              msg.role === 'user' ? styles.userRow : styles.assistantRow
            }`}
          >
            <div
              className={`${styles.bubble} ${
                msg.role === 'user' ? styles.userBubble : styles.assistantBubble
              }`}
            >
              {msg.content ? (
                msg.content
              ) : (
                <span className={styles.thinkingDots}>{t.chat.thinking}</span>
              )}
            </div>
          </div>
        ))}

        {modelState === 'confirming' && pendingQuestion && (
          <div className={styles.confirmCard}>
            <div className={styles.confirmHeader}>
              <IconDownload size={18} />
              <span>{t.chat.confirmTitle}</span>
            </div>
            <p className={styles.confirmText}>{t.chat.confirmDescription}</p>
            <div className={styles.confirmMeta}>
              <div className={styles.confirmMetaRow}>
                <IconDownload size={15} className={styles.confirmMetaIcon} />
                <span>
                  <strong>{t.chat.confirmSizeLabel}:</strong> {t.chat.confirmSizeValue}
                </span>
              </div>
              <div className={styles.confirmMetaRow}>
                <IconShieldLock size={15} className={styles.confirmMetaIcon} />
                <span>{t.chat.confirmPrivacyNote}</span>
              </div>
              <div className={styles.confirmMetaRow}>
                <IconWifi size={15} className={styles.confirmMetaIcon} />
                <span>{t.chat.confirmMobileNote}</span>
              </div>
            </div>
            <div className={styles.confirmActions}>
              <button
                type="button"
                className={styles.primaryBtn}
                onClick={handleConfirmDownload}
              >
                <IconDownload size={16} />
                {t.chat.confirmButton}
              </button>
              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={handleCancelDownload}
              >
                {t.chat.cancelButton}
              </button>
            </div>
          </div>
        )}

        {modelState === 'loading' && (
          <div className={styles.progressCard}>
            <div className={styles.progressHeader}>
              <span>{t.chat.downloadingTitle}</span>
              <span>{downloadProgress}%</span>
            </div>
            <div className={styles.progressTrack}>
              <div
                className={styles.progressFill}
                style={{ width: `${Math.max(4, downloadProgress)}%` }}
              />
            </div>
            {downloadStatusText && (
              <div className={styles.progressDetail}>{downloadStatusText}</div>
            )}
          </div>
        )}

        {errorMessage && (
          <div className={styles.errorCard}>
            <span>{t.chat.errorGeneric}</span>
            <button type="button" className={styles.secondaryBtn} onClick={handleRetry}>
              <IconRefresh size={14} /> {t.chat.retry}
            </button>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <form className={styles.inputForm} onSubmit={handleFormSubmit}>
        <input
          type="text"
          className={styles.inputField}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.chat.inputPlaceholder}
          disabled={modelState === 'loading' || modelState === 'confirming' || isGenerating}
        />
        <button
          type="submit"
          className={styles.sendBtn}
          disabled={
            !input.trim() ||
            modelState === 'loading' ||
            modelState === 'confirming' ||
            isGenerating
          }
          aria-label={t.chat.send}
        >
          <IconSend size={18} />
        </button>
      </form>
      <div className={styles.disclaimer}>{t.chat.disclaimer}</div>
    </div>
    </>
  );
};

export default AskDereckChat;
