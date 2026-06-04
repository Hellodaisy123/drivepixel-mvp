"use client";

import type { PromptTemplate } from "@/data/templates";

type TemplateGalleryProps = {
  templates: PromptTemplate[];
  activeTemplateId?: string;
  onSelect: (template: PromptTemplate) => void;
};

export function TemplateGallery({ templates, activeTemplateId, onSelect }: TemplateGalleryProps) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {templates.map((template) => {
        const isActive = template.template_id === activeTemplateId;
        return (
          <button
            key={template.template_id}
            type="button"
            onClick={() => onSelect(template)}
            className={`group min-h-[188px] overflow-hidden rounded-2xl bg-neutral-50 text-left transition hover:-translate-y-0.5 hover:bg-neutral-100 ${
              isActive ? "ring-2 ring-blue-500" : "ring-1 ring-transparent"
            }`}
          >
            <div className="px-4 pt-4">
              <h3 className="min-h-11 text-[15px] font-medium leading-6 text-neutral-900">{template.template_name}</h3>
            </div>
            <div className="mt-2 h-32 overflow-hidden px-4">
              <img
                src="/template-stand.svg"
                alt={`${template.template_name} 模板预览`}
                className="h-full w-full translate-y-2 object-cover object-top transition duration-300 group-hover:translate-y-0"
              />
            </div>
          </button>
        );
      })}
    </section>
  );
}
