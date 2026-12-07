// Sahith Thopucherla | st944@njit.edu | December 7, 2026
// IT-302 Advanced Internet Applications, Section 451
// Phase 5 CUD Node.js Data using React.js Assignment

import { useEffect, useState } from 'react';
import { Alert, Button, Form } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import ObservationsDataService from '../service/ObservationsDataService';

export default function AddComment({ user }) {
  const { id, commentId } = useParams();
  const [observation, setObservation] = useState(null);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const request = new AbortController();
    setLoading(true);
    setError('');
    setSaved(false);
    setAllowed(false);
    setText('');
    async function load() {
      try {
        const record = await ObservationsDataService.getById(id, request.signal);
        if (request.signal.aborted) return;
        setObservation(record);
        if (commentId) {
          const comments = await ObservationsDataService.getComments(record.observationId, request.signal);
          if (request.signal.aborted) return;
          const comment = comments.find((item) => item._id === commentId);
          if (!comment) throw new Error('This comment could not be found.');
          if (comment.userId !== user?.id) throw new Error('Log in with the comment author’s user ID to edit this comment.');
          setText(comment.text);
        }
        setAllowed(true);
      } catch (failure) {
        if (!request.signal.aborted) setError(failure.response?.data?.error || failure.message || 'The comment form could not be loaded.');
      } finally {
        if (!request.signal.aborted) setLoading(false);
      }
    }
    if (user) load();
    else setLoading(false);
    return () => request.abort();
  }, [id, commentId, user]);

  async function submit(event) {
    event.preventDefault();
    if (!user || !allowed || !text.trim() || saving) return;
    setSaving(true);
    setError('');
    try {
      if (commentId) await ObservationsDataService.updateComment(commentId, text.trim(), user.id);
      else await ObservationsDataService.createComment({ observationId: observation.observationId, text: text.trim(), userName: user.name, userId: user.id });
      setSaved(true);
    } catch (failure) {
      setError(failure.response?.data?.error || 'Your comment could not be saved. Please try again.');
    } finally { setSaving(false); }
  }

  return (
    <>
      <Link to={'/observations/' + id}>Back to observation</Link>
      <h1 className="mt-3">{commentId ? 'Edit comment' : 'Add comment'}</h1>
      {!user ? <Alert variant="info"><Link to="/login">Log in</Link> to write a comment.</Alert> : (
        <>
          {loading && <p role="status">Loading comment form…</p>}
          {error && <Alert variant="danger">{error}</Alert>}
          {saved ? (
            <Alert variant="success" role="status">
              Your comment was successfully {commentId ? 'updated' : 'created'}.{' '}
              <Link to={'/observations/' + id}>View comments</Link>
            </Alert>
          ) : !loading && allowed && (
            <Form onSubmit={submit}>
              <p>Commenting on <strong>{observation.commonName}</strong> as {user.name} ({user.id}).</p>
              <Form.Group className="mb-3" controlId="commentText">
                <Form.Label>Comment</Form.Label>
                <Form.Control as="textarea" rows={5} required maxLength={5000} value={text} onChange={(event) => setText(event.target.value)} disabled={saving} />
                <Form.Text>Describe the observation using complete sentences. Maximum 5,000 characters.</Form.Text>
              </Form.Group>
              <Button type="submit" disabled={saving || !text.trim()}>{saving ? 'Saving…' : 'Save comment'}</Button>
            </Form>
          )}
        </>
      )}
    </>
  );
}
