'use client';
import { InactiveDetailPage } from '@/components/InactiveDetailPage';

interface Props { params: { id: string } }

export default function Page({ params }: Props) {
  return <InactiveDetailPage loanId={params.id}/>;
}
