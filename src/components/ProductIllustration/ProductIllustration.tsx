import { Bot, Database, MessageSquare, Radio, Server, Wrench } from 'lucide-react';
import styles from './ProductIllustration.module.scss';

interface ProductIllustrationProps {
  variant: 'boldchat' | 'boldagent';
}

/**
 * High-level conceptual flow diagrams for professional product contributions.
 * Intentionally abstract so no proprietary implementation details are exposed.
 */
export function ProductIllustration({ variant }: ProductIllustrationProps) {
  if (variant === 'boldagent') {
    return (
      <div className={styles.frame} aria-hidden="true">
        <div className={styles.flowGrid}>
          <div className={`${styles.node} ${styles.nodeAccent}`}>
            <Bot size={16} />
            <span className={styles.nodeTitle}>AI Chat UI</span>
            <span className={styles.nodeMeta}>React · TypeScript</span>
          </div>

          <span className={styles.connector} />

          <div className={styles.node}>
            <Server size={16} />
            <span className={styles.nodeTitle}>Backend API</span>
            <span className={styles.nodeMeta}>.NET Core · EF Core</span>
          </div>

          <span className={styles.connector} />

          <div className={styles.stackGroup}>
            <div className={styles.miniNode}>
              <Database size={14} />
              <span>RAG · pgvector</span>
            </div>
            <div className={`${styles.miniNode} ${styles.miniNodeSecondary}`}>
              <Wrench size={14} />
              <span>Tools · MCP</span>
            </div>
          </div>
        </div>
        <div className={styles.captionBar}>
          <span className={`mono ${styles.captionTag}`}>Conceptual Architecture</span>
          <span className={styles.captionText}>Retrieval + Agent Tooling</span>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.frame} aria-hidden="true">
      <div className={styles.flowGrid}>
        <div className={`${styles.node} ${styles.nodeAccent}`}>
          <MessageSquare size={16} />
          <span className={styles.nodeTitle}>Customer Chat</span>
          <span className={styles.nodeMeta}>Angular · SCSS</span>
        </div>

        <span className={styles.connector} />

        <div className={styles.node}>
          <Radio size={16} />
          <span className={styles.nodeTitle}>Real-Time Layer</span>
          <span className={styles.nodeMeta}>WebSockets · API</span>
        </div>

        <span className={styles.connector} />

        <div className={styles.stackGroup}>
          <div className={styles.miniNode}>
            <Server size={14} />
            <span>.NET Core API</span>
          </div>
          <div className={`${styles.miniNode} ${styles.miniNodeSecondary}`}>
            <Database size={14} />
            <span>PostgreSQL</span>
          </div>
        </div>
      </div>
      <div className={styles.captionBar}>
        <span className={`mono ${styles.captionTag}`}>Conceptual Architecture</span>
        <span className={styles.captionText}>Live Messaging Flow</span>
      </div>
    </div>
  );
}
