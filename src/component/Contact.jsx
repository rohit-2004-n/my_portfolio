
import React, { useState } from 'react';
import { FaArrowRight } from 'react-icons/fa';

function Contact() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');

    try {
      const response = await fetch(
        'https://my-portfolio-backend-wv3g.onrender.com/api/contact',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      setStatus('Message sent successfully!');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });

    } catch (error) {
      setStatus(error.message || 'Something went wrong!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id='Contact' className='py-20'>
      <div className='max-w-7xl mx-auto px-6'>

        <div className='text-center mb-16'>
          <h1 className='text-4xl lg:text-5xl font-bold mb-6'>
            Get In <span className='text-teal-800'>Touch</span>
          </h1>
          <p className='mb-2'>
            Have a project in mind or want to discuss potential opportunities?
          </p>
        </div>

        <div className='max-w-3xl mx-auto'>
          <form onSubmit={handleSubmit} className='space-y-6'>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
              <input
                name='name'
                value={formData.name}
                onChange={handleChange}
                required
                maxLength={80}
                className='px-4 py-3 w-full border border-zinc-500 rounded outline-none'
                placeholder='Enter Name'
              />

              <input
                name='email'
                value={formData.email}
                onChange={handleChange}
                required
                type='email'
                maxLength={254}
                className='px-4 py-3 w-full border border-zinc-500 rounded outline-none'
                placeholder='Enter Email'
              />
            </div>

            <input
              name='subject'
              value={formData.subject}
              onChange={handleChange}
              required
              maxLength={150}
              className='px-4 py-3 w-full border border-zinc-500 rounded outline-none'
              placeholder='Enter Subject'
            />

            <textarea
              name='message'
              value={formData.message}
              onChange={handleChange}
              required
              maxLength={3000}
              className='px-4 py-3 w-full border h-40 border-zinc-500 rounded outline-none resize-none'
              placeholder='Enter Message'
            />

            {status && (
              <p role='status' aria-live='polite'
                 className='text-center text-sm'>
                {status}
              </p>
            )}

            <div className='flex items-center justify-center'>
              <button
                type='submit'
                disabled={loading}
                className='flex items-center gap-2 px-8 py-4 bg-zinc-800 text-white cursor-pointer hover:bg-zinc-900 transition rounded-full disabled:opacity-50'
              >
                {loading ? 'Sending...' : 'Send Message'}
                <FaArrowRight />
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
