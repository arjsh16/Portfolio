"use client";

import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { toast, Toaster } from 'react-hot-toast';

emailjs.init('Fr5p1BxsBRpM3bvIj');

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    emailjs.sendForm('service_k5yekkj', 'template_bcgam4l', form.current as HTMLFormElement, 'Fr5p1BxsBRpM3bvIj')
      .then((result) => {
        toast.success('Message sent successfully!');
        form.current?.reset();
      })
      .catch((error) => {
        toast.error('Failed to send message. Please try again.');
        console.log(error.text);
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <section id="contact" className="bg-gray-100 py-20">
      <Toaster position="top-right" />
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">Lets build something together!!!</h2>
        <form ref={form} onSubmit={sendEmail} className="max-w-md mx-auto">
          <div className="mb-4">
            <label htmlFor="name" className="block mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className="w-full p-2 border rounded"
              required
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            </div>
          <div className="mb-4">
            <label htmlFor="email" className="block mb-2">
              E-Mail
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="w-full p-2 border rounded"
              required
              placeholder="YourMail@whatever.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="mb-4">
            <label htmlFor="message" className="block mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              className="w-full p-2 border rounded"
              required
              placeholder="Drop me a message!"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            ></textarea>
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className={`
              bg-blue-500 text-white px-6 py-2 rounded-full 
              hover:bg-blue-600 transition-colors transition-transform duration-300 ease-in-out shadow-md hover:shadow-xl transform hover:-translate-y-1 inline-block
              ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </section>
  );
}
