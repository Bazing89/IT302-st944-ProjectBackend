// Sahith Thopucherla | st944@njit.edu | December 7, 2026
// IT-302 Advanced Internet Applications, Section 451
// Phase 5 CUD Node.js Data using React.js Assignment

import { useEffect, useState } from 'react';
import { Alert, Button, Card, Col, Row } from 'react-bootstrap';
import { Link, useLocation, useParams } from 'react-router-dom';
import ObservationsDataService from '../service/ObservationsDataService';

export default function Observation({ user }) {
  const { id } = useParams();
  const { state } = useLocation();
  const [observation, setObservation] = useState(null);
  const [error, setError] = useState('');
  const [comments, setComments] = useState(null);
  const [commentError, setCommentError] = useState('');
  const [deleting, setDeleting] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const request = new AbortController();
    setObservation(null);
    setError('');
    // A direct visit retrieves the record using only the ID in the URL.
    ObservationsDataService.getById(id, request.signal)
      .then((record) => {
        if (!request.signal.aborted) setObservation(record);
      })
      .catch((failure) => {
        if (request.signal.aborted) return;
        setError([400, 404].includes(failure.response?.status)
          ? 'This observation could not be found.'
          : 'The observation could not be loaded.');
      });
    return () => request.abort();
  }, [id]);

  useEffect(() => {
    if (!observation) return;
    const request = new AbortController();
    setComments(null);
    setCommentError('');
    setNotice('');
    setDeleteTarget(null);
    ObservationsDataService.getComments(observation.observationId, request.signal)
      .then((items) => { if (!request.signal.aborted) setComments(items); })
      .catch(() => { if (!request.signal.aborted) setCommentError('Comments could not be loaded. Please try again.'); });
    return () => request.abort();
  }, [observation]);

  async function deleteComment(comment) {
    if (!user || comment.userId !== user.id || deleting) return;
    setDeleting(comment._id);
    setCommentError('');
    setNotice('');
    try {
      await ObservationsDataService.deleteComment(comment._id, user.id);
      setComments((items) => items.filter((item) => item._id !== comment._id));
      setDeleteTarget(null);
      setNotice('The comment was successfully deleted.');
    } catch (failure) {
      setCommentError(failure.response?.data?.error || 'The comment could not be deleted. Please try again.');
    } finally { setDeleting(null); }
  }

  return (
    <>
      <Link to={state?.search ? '/observations?' + state.search : '/observations'}>Back to observations</Link>
      {error && <Alert variant="danger" className="mt-3">{error}</Alert>}
      {!observation && !error && <p role="status" className="mt-3">Loading observation…</p>}
      {observation && (
        <article className="mt-3">
          <h1>{observation.commonName}</h1>
          <p className="lead fst-italic">{observation.scientificName}</p>
          <Row className="g-4">
            {observation.image && (
              <Col md={5}>
                <img className="img-fluid rounded" src={observation.image} alt={observation.commonName} />
              </Col>
            )}
            <Col md={7}>
              <Card>
                <Card.Body>
                  <h2 className="h5">Observation details</h2>
                  <dl className="row mb-0">
                    <dt className="col-sm-4">Observed on</dt><dd className="col-sm-8">{observation.observedOn}</dd>
                    <dt className="col-sm-4">Location</dt><dd className="col-sm-8">{observation.placeGuess ?? 'Unspecified'}</dd>
                    <dt className="col-sm-4">Observer</dt><dd className="col-sm-8">{observation.observer}</dd>
                    <dt className="col-sm-4">Taxonomic group</dt><dd className="col-sm-8">{observation.iconicTaxon}</dd>
                    <dt className="col-sm-4">Quality grade</dt><dd className="col-sm-8 text-capitalize">{observation.qualityGrade}</dd>
                    <dt className="col-sm-4">Observation ID</dt><dd className="col-sm-8">{observation.observationId}</dd>
                  </dl>
                  <a href={observation.observationUrl}>View original observation on iNaturalist</a>
                </Card.Body>
              </Card>
            </Col>
          </Row>
          <section className="mt-4" aria-labelledby="commentsHeading">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h2 id="commentsHeading">Comments</h2>
              {user && <Button as={Link} to={'/observations/' + id + '/comment'}>Add comment</Button>}
            </div>
            {!user && <p><Link to="/login">Log in</Link> to add a comment or edit your own comments.</p>}
            {notice && <Alert variant="success" role="status">{notice}</Alert>}
            {commentError && <Alert variant="danger">{commentError}</Alert>}
            {comments === null && !commentError && <p role="status">Loading comments…</p>}
            {comments?.length === 0 && <p>No comments yet. Share your observations.</p>}
            {comments?.map((comment) => (
              <Card key={comment._id} className="mb-3">
                <Card.Body>
                  <Card.Title as="h3" className="h6">{comment.userName}</Card.Title>
                  <p className="text-muted small">Updated {new Date(comment.lastModified).toLocaleString()}</p>
                  <p style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{comment.text}</p>
                  {user?.id === comment.userId && (
                    deleteTarget === comment._id ? (
                      <div role="group" aria-label="Confirm comment deletion">
                        <p>Delete this comment?</p>
                        <Button variant="danger" disabled={!!deleting} onClick={() => deleteComment(comment)}>{deleting === comment._id ? 'Deleting…' : 'Confirm delete'}</Button>{' '}
                        <Button variant="outline-secondary" disabled={!!deleting} onClick={() => setDeleteTarget(null)}>Cancel</Button>
                      </div>
                    ) : (
                      <div className="d-flex gap-2">
                        <Button as={Link} variant="outline-primary" size="sm" to={'/observations/' + id + '/comment/' + comment._id}>Edit comment</Button>
                        <Button variant="outline-danger" size="sm" disabled={!!deleting} onClick={() => setDeleteTarget(comment._id)}>Delete comment</Button>
                      </div>
                    )
                  )}
                </Card.Body>
              </Card>
            ))}
          </section>
        </article>
      )}
    </>
  );
}
