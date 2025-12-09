import { toast, ToastOptions, TypeOptions } from 'react-toastify';

/**
 * Configuración por defecto para los toasts
 */
const defaultOptions: ToastOptions = {
    position: "top-right",
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
};

/**
 * Función helper para mostrar toasts
 */
const createToast = (type: TypeOptions) => {
    return (message: string, options?: ToastOptions) => {
        toast(message, {
            ...defaultOptions,
            ...options,
            type,
        });
    };
};

/**
 * Objeto con métodos para cada tipo de toast
 */
export const showToast = {
    success: createToast('success'),
    error: createToast('error'),
    info: createToast('info'),
    warning: createToast('warning'),
    default: createToast('default'),
};

/**
 * Toast de promesa (útil para operaciones asíncronas)
 */
export const toastPromise = <T,>(
    promise: Promise<T>,
    messages: {
        pending: string;
        success: string;
        error: string;
    }
) => {
    return toast.promise(promise, {
        pending: messages.pending,
        success: messages.success,
        error: messages.error,
    }, defaultOptions);
};

