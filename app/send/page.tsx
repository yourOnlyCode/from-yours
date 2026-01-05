"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail } from "lucide-react";

export default function SendPage() {
  const searchParams = useSearchParams();
  const [senderEmail, setSenderEmail] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [magicLink, setMagicLink] = useState("");

  useEffect(() => {
    // Generate magic link from card ID in URL params
    const cardId = searchParams.get("cardId");
    if (cardId) {
      setMagicLink(`${window.location.origin}/card/${cardId}`);
    }
  }, [searchParams]);

  const handleSendEmail = () => {
    const subject = "You've received a card From Yours! 💌";
    const body = `From Yours
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Someone special sent you a personalized card!

Click the link below to view your card:
${magicLink}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Sent with love from From Yours
${window.location.origin}`;

    const mailtoLink = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 flex items-center justify-center p-6">
      <div className="glass rounded-3xl p-8 max-w-lg w-full space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Send Your Card
          </h1>
          <p className="text-muted-foreground">
            Enter the details below to send your card via email
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="senderEmail">Your Email</Label>
            <Input
              id="senderEmail"
              type="email"
              placeholder="your@email.com"
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="recipientEmail">Recipient Email</Label>
            <Input
              id="recipientEmail"
              type="email"
              placeholder="recipient@email.com"
              value={recipientEmail}
              onChange={(e) => setRecipientEmail(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="magicLink">Magic Link</Label>
            <Input
              id="magicLink"
              type="text"
              value={magicLink}
              readOnly
              className="bg-white/50"
            />
          </div>
        </div>

        <Button
          onClick={handleSendEmail}
          disabled={!senderEmail || !recipientEmail || !magicLink}
          size="lg"
          className="w-full"
        >
          <Mail className="h-4 w-4 mr-2" />
          Open Email Client
        </Button>

        <p className="text-xs text-center text-muted-foreground">
          This will open your default email application with the card link pre-filled
        </p>
      </div>
    </div>
  );
}
