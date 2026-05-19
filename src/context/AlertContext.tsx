import React, { createContext, useContext, useState, ReactNode } from 'react';
import AlertPopup from '../components/common/AlertPopup';

type AlertType = 'info' | 'confirm' | 'error' | 'success';

interface AlertOptions {
  title?: string;
  message: string;
  type?: AlertType;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
}

interface AlertContextType {
  showAlert: (options: AlertOptions) => void;
}

const AlertContext = createContext<AlertContextType>({
  showAlert: () => {},
});

export const useAlert = () => useContext(AlertContext);

export const AlertProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [alertOptions, setAlertOptions] = useState<AlertOptions | null>(null);

  const showAlert = (options: AlertOptions) => setAlertOptions(options);
  const closeAlert = () => setAlertOptions(null);

  const handleConfirm = () => {
    alertOptions?.onConfirm?.();
    closeAlert();
  };

  const handleCancel = () => {
    alertOptions?.onCancel?.();
    closeAlert();
  };

  return (
    <AlertContext.Provider value={{ showAlert }}>
      {children}
      <AlertPopup
        visible={!!alertOptions}
        title={alertOptions?.title}
        message={alertOptions?.message || ''}
        type={alertOptions?.type || 'info'}
        confirmText={alertOptions?.confirmText}
        cancelText={alertOptions?.cancelText}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </AlertContext.Provider>
  );
};
