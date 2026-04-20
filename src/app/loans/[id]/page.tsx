'use client';
import { LoanDetailPage } from '@/components/LoanDetailPage';

interface Props { params: { id: string } }

export default function Page({ params }: Props) {
  return <LoanDetailPage loanId={params.id}/>;
}
