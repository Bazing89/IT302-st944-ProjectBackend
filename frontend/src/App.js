// Sahith Thopucherla | st944@njit.edu | December 7, 2026
// IT-302 Advanced Internet Applications, Section 451
// Phase 5 CUD Node.js Data using React.js Assignment

import { useState } from 'react';
import { Button, Container, Nav, Navbar } from 'react-bootstrap';
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom';
import ObservationsList from './components/ObservationsList';
import Observation from './components/observation';
import Login from './components/login';
import AddComment from './components/addcomment';

export default function App() {
  const [user, setUser] = useState(null);
  return (
    <BrowserRouter basename="/st944">
      <Navbar bg="dark" variant="dark" expand>
        <Container className="flex-wrap gap-2">
          <Navbar.Brand as={Link} to="/observations">iNaturalist Observations</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/observations">Observations</Nav.Link>
          </Nav>
          {user ? (
            <div className="d-flex align-items-center gap-2">
              <Navbar.Text>Signed in as {user.name} ({user.id})</Navbar.Text>
              <Button size="sm" variant="outline-light" onClick={() => setUser(null)}>Log out</Button>
            </div>
          ) : <Nav><Nav.Link as={Link} to="/login">Log in</Nav.Link></Nav>}
        </Container>
      </Navbar>
      <Container as="main" className="py-4">
        <Routes>
          <Route index element={<ObservationsList />} />
          <Route path="observations" element={<ObservationsList />} />
          <Route path="observations/:id" element={<Observation user={user} />} />
          <Route path="observations/:id/comment" element={<AddComment user={user} />} />
          <Route path="observations/:id/comment/:commentId" element={<AddComment user={user} />} />
          <Route path="login" element={user ? <Navigate to="/observations" replace /> : <Login login={setUser} />} />
          <Route path="*" element={<Navigate to="/observations" replace />} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
}
