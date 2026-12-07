// Sahith Thopucherla | st944@njit.edu | December 7, 2026
// IT-302 Advanced Internet Applications, Section 451
// Phase 5 CUD Node.js Data using React.js Assignment

import { useState } from 'react';
import { Button, Form } from 'react-bootstrap';

export default function Login({ login }) {
  const [name, setName] = useState('');
  const [id, setId] = useState('');
  function submit(event) {
    event.preventDefault();
    if (name.trim() && id.trim()) login({ name: name.trim(), id: id.trim() });
  }
  return (
    <>
      <h1>Log in</h1>
      <p>Enter your full name and user ID to add comments. Use the same ID to edit your comments during this session.</p>
      <Form onSubmit={submit} style={{ maxWidth: '32rem' }}>
        <Form.Group className="mb-3" controlId="userName">
          <Form.Label>Full name</Form.Label>
          <Form.Control required maxLength={100} value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" />
        </Form.Group>
        <Form.Group className="mb-3" controlId="userId">
          <Form.Label>User ID</Form.Label>
          <Form.Control required maxLength={100} value={id} onChange={(event) => setId(event.target.value)} autoComplete="username" />
        </Form.Group>
        <Button type="submit" disabled={!name.trim() || !id.trim()}>Log in</Button>
      </Form>
    </>
  );
}
