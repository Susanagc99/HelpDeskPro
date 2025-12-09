import Swal, { SweetAlertOptions, SweetAlertResult } from 'sweetalert2';

/**
 * Success alert
 */
export const showSuccessAlert = (
    title: string,
    text?: string,
    options?: SweetAlertOptions
): Promise<SweetAlertResult> => {
    return Swal.fire({
        icon: 'success',
        title,
        text,
        confirmButtonColor: '#3b82f6',
        confirmButtonText: 'Accept',
        ...options,
    });
};

/**
 * Error alert
 */
export const showErrorAlert = (
    title: string,
    text?: string,
    options?: SweetAlertOptions
): Promise<SweetAlertResult> => {
    return Swal.fire({
        icon: 'error',
        title,
        text,
        confirmButtonColor: '#3b82f6',
        confirmButtonText: 'Accept',
        ...options,
    });
};

/**
 * Warning alert
 */
export const showWarningAlert = (
    title: string,
    text?: string,
    options?: SweetAlertOptions
): Promise<SweetAlertResult> => {
    return Swal.fire({
        icon: 'warning',
        title,
        text,
        confirmButtonColor: '#3b82f6',
        confirmButtonText: 'Accept',
        ...options,
    });
};

/**
 * Info alert
 */
export const showInfoAlert = (
    title: string,
    text?: string,
    options?: SweetAlertOptions
): Promise<SweetAlertResult> => {
    return Swal.fire({
        icon: 'info',
        title,
        text,
        confirmButtonColor: '#3b82f6',
        confirmButtonText: 'Accept',
        ...options,
    });
};

/**
 * Confirmation alert (with Yes/No buttons)
 */
export const showConfirmAlert = (
    title: string,
    text?: string,
    options?: SweetAlertOptions
): Promise<SweetAlertResult> => {
    return Swal.fire({
        icon: 'question',
        title,
        text,
        showCancelButton: true,
        confirmButtonText: 'Yes, continue',
        cancelButtonText: 'Cancel',
        confirmButtonColor: '#3b82f6',
        cancelButtonColor: '#ef4444',
        ...options,
    });
};

/**
 * Delete/close confirmation alert
 */
export const showDeleteConfirmAlert = (
    itemName: string = 'this item',
    options?: SweetAlertOptions
): Promise<SweetAlertResult> => {
    return Swal.fire({
        icon: 'warning',
        title: 'Are you sure?',
        text: `This action will affect ${itemName}`,
        showCancelButton: true,
        confirmButtonText: 'Yes, continue',
        cancelButtonText: 'Cancel',
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#6b7280',
        ...options,
    });
};
