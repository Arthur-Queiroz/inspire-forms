"use client";

import { useState } from "react";

interface FormData {
  inadimplentes: string;
  plano: string;
  wellhub: string;
  totalpass: string;
}

interface FormErrors {
  inadimplentes?: string;
  plano?: string;
  wellhub?: string;
  totalpass?: string;
}

export default function Home() {
  const [formData, setFormData] = useState<FormData>({
    inadimplentes: "",
    plano: "",
    wellhub: "",
    totalpass: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateNumberField = (value: string): string | undefined => {
    const numValue = Number(value);
    if (value === "" || isNaN(numValue) || numValue < 0) {
      return "Deve ser um número maior ou igual a zero";
    }
    return undefined;
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    newErrors.inadimplentes = validateNumberField(formData.inadimplentes);
    newErrors.plano = validateNumberField(formData.plano);
    newErrors.wellhub = validateNumberField(formData.wellhub);
    newErrors.totalpass = validateNumberField(formData.totalpass);

    setErrors(newErrors);
    return !Object.values(newErrors).some(error => error !== undefined);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (validateForm()) {
      setIsSubmitted(true);
      console.log("Formulário enviado com sucesso:", formData);

      // Resetar formulário após 3 segundos
      setTimeout(() => {
        setFormData({
          inadimplentes: "",
          plano: "",
          wellhub: "",
          totalpass: "",
        });
        setIsSubmitted(false);
        setErrors({});
      }, 3000);
    }
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Validar campo em tempo real
    const error = validateNumberField(value);
    setErrors(prev => ({ ...prev, [field]: error }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <main className="w-full max-w-2xl">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Inspire Forms
            </h1>
            <p className="text-gray-600">
              Preencha todos os campos com números maiores ou iguais a zero
            </p>
          </div>

          {isSubmitted && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800 font-medium">
                ✓ Formulário enviado com sucesso!
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* INADIMPLENTES */}
            <div>
              <label
                htmlFor="inadimplentes"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                INADIMPLENTES
              </label>
              <input
                type="number"
                id="inadimplentes"
                value={formData.inadimplentes}
                onChange={(e) => handleChange("inadimplentes", e.target.value)}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-black ${
                  errors.inadimplentes
                    ? "border-red-500 bg-red-50"
                    : "border-gray-300"
                }`}
              />
              {errors.inadimplentes && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.inadimplentes}
                </p>
              )}
            </div>

            {/* PLANO */}
            <div>
              <label
                htmlFor="plano"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                PLANO
              </label>
              <input
                type="number"
                id="plano"
                value={formData.plano}
                onChange={(e) => handleChange("plano", e.target.value)}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-black ${
                  errors.plano ? "border-red-500 bg-red-50" : "border-gray-300"
                }`}
              />
              {errors.plano && (
                <p className="mt-1 text-sm text-red-600">{errors.plano}</p>
              )}
            </div>

            {/* WELLHUB */}
            <div>
              <label
                htmlFor="wellhub"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                WELLHUB
              </label>
              <input
                type="number"
                id="wellhub"
                value={formData.wellhub}
                onChange={(e) => handleChange("wellhub", e.target.value)}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-black ${
                  errors.wellhub
                    ? "border-red-500 bg-red-50"
                    : "border-gray-300"
                }`}
              />
              {errors.wellhub && (
                <p className="mt-1 text-sm text-red-600">{errors.wellhub}</p>
              )}
            </div>

            {/* TOTALPASS */}
            <div>
              <label
                htmlFor="totalpass"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                TOTALPASS
              </label>
              <input
                type="number"
                id="totalpass"
                value={formData.totalpass}
                onChange={(e) => handleChange("totalpass", e.target.value)}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-black ${
                  errors.totalpass
                    ? "border-red-500 bg-red-50"
                    : "border-gray-300"
                }`}

              />
              {errors.totalpass && (
                <p className="mt-1 text-sm text-red-600">{errors.totalpass}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              Enviar
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
