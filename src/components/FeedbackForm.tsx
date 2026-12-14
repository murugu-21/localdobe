import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { sendFeedback } from '../lib/analytics';

const MAX_LENGTH = 2000;

type Status = 'idle' | 'sending' | 'sent' | 'failed';

interface Props {
  surveyId: string;
  questionId: string;
  question: string;
}

export default function FeedbackForm({ surveyId, questionId, question }: Props) {
  const [text, setText] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (status === 'sending' || !text.trim()) return;
    setStatus('sending');
    const fromPath = new URLSearchParams(window.location.search).get('from') ?? '';
    const sent = await sendFeedback({ surveyId, questionId, question, text: text.trim(), fromPath });
    setStatus(sent ? 'sent' : 'failed');
    if (sent) setText('');
  }

  if (status === 'sent') {
    return (
      <div role="status" className="rounded-lg border border-border bg-panel p-4">
        <p className="font-medium">Thanks, your feedback was sent.</p>
        <Button type="button" variant="link" className="mt-1 h-auto px-0" onClick={() => setStatus('idle')}>
          Send more feedback
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <Label htmlFor="feedback-text">{question}</Label>
      <Textarea
        id="feedback-text"
        data-testid="feedback-text"
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          if (status === 'failed') setStatus('idle');
        }}
        maxLength={MAX_LENGTH}
        className="min-h-32"
        aria-describedby="feedback-hint"
        disabled={status === 'sending'}
        required
      />
      <p id="feedback-hint" className="text-sm text-muted">
        Don't paste anything from your documents; describe the problem instead. Add your email
        address if you'd like a reply. {text.length}/{MAX_LENGTH}
      </p>
      {status === 'failed' && (
        <p role="alert" className="text-sm text-destructive">
          Your feedback could not be sent, possibly because an ad-blocker stopped it. Your text is
          still here, so try again or email it to the address below.
        </p>
      )}
      <div>
        <Button type="submit" size="lg" disabled={status === 'sending' || !text.trim()}>
          {status === 'sending' ? 'Sending…' : 'Send feedback'}
        </Button>
      </div>
    </form>
  );
}
