'use client'

import * as React from 'react'
import { toast as sonnerToast, Toaster } from 'sonner'

interface UseToastReturn {
  toast: typeof sonnerToast
  dismiss: (id?: string) => void
}

function useToast(): UseToastReturn {
  // Wrap sonner's toast methods
  const toast = sonnerToast

  const dismiss = (id?: string) => {
    if (id) {
      toast.dismiss(id)
    } else {
      toast.dismiss()
    }
  }

  return { toast, dismiss }
}

export { useToast, sonnerToast as toast }
