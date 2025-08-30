import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card.jsx";
import { Input } from "@/components/ui/input.jsx";
import { Textarea } from "@/components/ui/textarea.jsx";
import { Button } from "@/components/ui/button.jsx";

export default function FeedbackForm() {
  const [formData, setFormData] = useState({ name: "", email: "", feedback: "" });
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(formData);
    setFormData({ name: "", email: "", feedback: "" });
  };

  return (
    <Card className="p-4">
      <h2 className="text-lg font-bold mb-2">Feedback Form</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <Input
          placeholder="Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <Input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <Textarea
          placeholder="Your Feedback"
          value={formData.feedback}
          onChange={(e) => setFormData({ ...formData, feedback: e.target.value })}
        />
        <Button type="submit">Submit</Button>
      </form>

      {submitted && (
        <CardContent className="mt-4 border-t pt-3">
          <p><strong>Name:</strong> {submitted.name}</p>
          <p><strong>Email:</strong> {submitted.email}</p>
          <p><strong>Feedback:</strong> {submitted.feedback}</p>
        </CardContent>
      )}
    </Card>
  );
}
