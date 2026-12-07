// Sahith Thopucherla | st944@njit.edu | December 7, 2026
// IT-302 Advanced Internet Applications, Section 451
// Phase 5 CUD Node.js Data using React.js Assignment

import axios from 'axios';

const api = axios.create({
  baseURL: (process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000').replace(/\/$/, '') + '/api/v1/st944/observations',
  timeout: 60000,
});

export default class ObservationsDataService {
  static async getAll(name, pageNumber, signal) {
    // The same endpoint handles both the unfiltered and filtered lists.
    const { data } = await api.get('', {
      params: { name: name || undefined, pageNumber, itemsPerPage: 9 },
      signal,
    });
    return data;
  }

  static async getById(id, signal) {
    const { data } = await api.get('/id/' + encodeURIComponent(id), { signal });
    return data;
  }

  static async getComments(observationId, signal) {
    const { data } = await api.get('/comments', { params: { observationId }, signal });
    return data.comments;
  }

  static async createComment(comment) {
    const { data } = await api.post('/comments', comment);
    return data.comment;
  }

  static async updateComment(commentId, text, userId) {
    const { data } = await api.put('/comments', { commentId, text, userId });
    return data.comment;
  }

  static async deleteComment(commentId, userId) {
    const { data } = await api.delete('/comments', { data: { commentId, userId } });
    return data;
  }
}
