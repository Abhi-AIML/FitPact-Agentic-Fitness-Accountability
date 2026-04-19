import axios from 'axios';

const api = axios.create({
  baseURL: '/api/workouts'
});

export const verifyRep = async (base64Frame, exerciseType) => {
  try {
    const response = await api.post('/verify-rep', {
      frame: base64Frame,
      exerciseType
    });
    return response.data;
  } catch (error) {
    console.error("Error verifying rep:", error);
    return { rep_counted: false, form_score: 0, feedback: "Error connecting to AI" };
  }
};
