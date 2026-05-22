import { useState, type FormEvent } from 'react';
import type { CreateProjectPayload } from '../types/project';

interface CreateProjectModalProps {
  isOpen: boolean;
  creating: boolean;
  error: string | null;
  onClose: () => void;
  onSubmit: (payload: CreateProjectPayload) => Promise<boolean>;
  onClearError: () => void;
}

export function CreateProjectModal({
  isOpen,
  creating,
  error,
  onClose,
  onSubmit,
  onClearError,
}: CreateProjectModalProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleClose = () => {
    // Clear external errors before closing
    onClearError();
    onClose();
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setValidationError(null);
    onClearError();

    const trimmedName = name.trim();

    if (!trimmedName) {
      setValidationError('El nombre del proyecto es obligatorio.');
      return;
    }

    if (trimmedName.length < 3 || trimmedName.length > 20) {
      setValidationError('El nombre debe tener entre 3 y 20 caracteres.');
      return;
    }

    const trimmedDescription = description.trim();
    if (
      trimmedDescription.length > 0 &&
      (trimmedDescription.length < 3 || trimmedDescription.length > 50)
    ) {
      setValidationError('La descripción debe tener entre 3 y 50 caracteres.');
      return;
    }

    const success = await onSubmit({
      name: trimmedName,
      description: trimmedDescription || undefined,
    });

    if (success) {
      handleClose();
    }
  }

  const displayError = validationError ?? error;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/70 px-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-project-title"
    >
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        aria-label="Cerrar modal"
        onClick={handleClose}
      />

      <div className="relative w-full max-w-md bg-[#1a1d27] border border-[#2a2d3e] rounded-[12px] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
        <h2
          id="create-project-title"
          className="text-lg font-semibold text-[#f0f2f8]"
        >
          Crear proyecto
        </h2>
        <p className="mt-1 text-sm text-[#8b92a5]">
          El proyecto se creará en el workspace activo.
        </p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
          <div>
            <label htmlFor="project-name" className="block mb-1.5 text-[13px] text-[#8b92a5] font-medium">
              Nombre <span className="text-[#ef4444]">*</span>
            </label>
            <input
              id="project-name"
              name="name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setValidationError(null);
              }}
              disabled={creating}
              maxLength={20}
              className="w-full bg-[#0f1117] border border-[#2a2d3e] text-[#f0f2f8] rounded-[6px] px-4 py-2 text-sm focus:border-[#4f6ef7] focus:ring-1 focus:ring-[#4f6ef7] transition-all outline-none"
              placeholder="Mi nuevo proyecto"
            />
          </div>

          <div>
            <label htmlFor="project-description" className="block mb-1.5 text-[13px] text-[#8b92a5] font-medium">
              Descripción
            </label>
            <textarea
              id="project-description"
              name="description"
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                setValidationError(null);
              }}
              disabled={creating}
              rows={3}
              maxLength={50}
              className="w-full bg-[#0f1117] border border-[#2a2d3e] text-[#f0f2f8] rounded-[6px] px-4 py-2 text-sm focus:border-[#4f6ef7] focus:ring-1 focus:ring-[#4f6ef7] transition-all outline-none resize-none"
              placeholder="Opcional (mín. 3 caracteres si se indica)"
            />
          </div>

          {displayError && (
            <div role="alert" className="bg-[#ef4444]/10 border border-[#ef4444]/20 text-[#ef4444] text-xs py-2 px-3 rounded">
              {displayError}
            </div>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              disabled={creating}
              className="bg-[#222536] text-[#8b92a5] hover:bg-[#2a2d3e] hover:text-[#f0f2f8] px-4 py-2 rounded-[6px] text-sm font-medium transition-all"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={creating}
              className="flex items-center gap-2 bg-[#4f6ef7] hover:bg-[#6b84f8] text-white font-semibold rounded-[6px] px-4 py-2 transition-colors duration-200"
            >
              {creating ? (
                <>
                  <span
                    className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
                    aria-hidden
                  />
                  Creando...
                </>
              ) : (
                'Crear proyecto'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
