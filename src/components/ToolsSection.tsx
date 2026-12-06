import { GraduationCap, MessageSquare } from 'lucide-react';
import { TOOLS_AND_LEARNING, type ToolCredential } from '../data/portfolioData';

function ToolIcon({ icon }: { icon: ToolCredential['icon'] }) {
  const cls = 'w-8 h-8 text-primary-container dark:text-inverse-primary';
  switch (icon) {
    case 'forum':
      return <MessageSquare className={cls} aria-hidden="true" />;
    case 'school':
      return <GraduationCap className={cls} aria-hidden="true" />;
  }
}

export function ToolsSection() {
  return (
    <section
      id="tools"
      className="bg-surface dark:bg-inverse-surface py-16 md:py-24 transition-colors duration-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <div className="max-w-2xl mb-12 space-y-3">
          <p className="font-label text-xs font-semibold tracking-[0.05em] text-primary-container dark:text-inverse-primary">
            Capabilities
          </p>
          <h2 className="font-display font-bold text-3xl leading-9 md:text-[40px] md:leading-[48px] tracking-[-0.015em] text-on-surface dark:text-inverse-on-surface text-balance">
            Tools and Learning
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TOOLS_AND_LEARNING.map((tool) => (
            <div
              key={tool.id}
              className="bg-surface-container-lowest dark:bg-on-surface p-8 rounded-xl ambient-shadow border border-outline-variant/20 dark:border-outline/20 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <ToolIcon icon={tool.icon} />
                  <span className="font-label text-xs font-semibold tracking-[0.05em] text-primary-container dark:text-inverse-primary">
                    {tool.category}
                  </span>
                </div>
                <h3 className="font-label font-semibold text-xl leading-7 text-on-surface dark:text-inverse-on-surface">
                  {tool.name}
                </h3>
                <p className="font-body text-base leading-6 text-on-surface-variant dark:text-surface-variant">
                  {tool.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
