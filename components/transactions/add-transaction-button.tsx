'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { AddTransactionModal } from './add-transaction-modal';

export function AddTransactionButton() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <Button onClick={() => setShowModal(true)}>
        <Plus className="mr-2 h-4 w-4" />
        Add Transaction
      </Button>

      <AddTransactionModal open={showModal} onOpenChange={setShowModal} />
    </>
  );
}
