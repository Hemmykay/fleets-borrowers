'use client';
import { useAuth } from '@/context/AuthContext';
import { Toast } from '@/components/ui/primitives';

export function ToastWrapper() {
  const { toast, setToast } = useAuth();
  if (!toast) return null;
  return <Toast msg={toast} onDone={() => setToast(null)}/>;
}
