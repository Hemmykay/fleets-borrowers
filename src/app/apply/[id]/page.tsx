'use client';
import { ApplyPage } from '@/components/ApplyPage';

interface Props { params: { id: string } }

export default function Page({ params }: Props) {
  return <ApplyPage contractId={params.id}/>;
}
