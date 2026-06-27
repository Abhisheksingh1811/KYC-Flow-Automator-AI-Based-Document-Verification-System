import React, { useState } from 'react';
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
  CircularProgress,
} from '@mui/material';
import KYCResponse from './KYCResponse';

const KYCForm = () => {
  const [formData, setFormData] = useState({
    customer_id: '',
    full_name: '',
    id_document: null,
    selfie: null,
  });

  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateImage = (file) => {
    if (!file) {
      return { valid: false, error: 'No file selected' };
    }

    if (!file.type.match('image.*')) {
      return { valid: false, error: 'File must be an image file such as JPEG or PNG.' };
    }

    const minSize = 100 * 1024; // 100 KB
    const maxSize = 5 * 1024 * 1024; // 5 MB

    if (file.size < minSize || file.size > maxSize) {
      return {
        valid: false,
        error: `File size must be between 100KB and 5MB. Current size: ${(file.size / 1024).toFixed(1)}KB`,
      };
    }

    return { valid: true };
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    const file = files?.[0];

    const validation = validateImage(file);

    if (!validation.valid) {
      setResponse({
        status: 'error',
        error_type: 'upload_error',
        message: 'Invalid file',
        details: validation.error,
      });

      e.target.value = '';
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: file,
    }));

    if (response?.error_type === 'upload_error') {
      setResponse(null);
    }
  };

  const getBackendErrorMessage = (result) => {
    if (!result) {
      return 'No response received from backend.';
    }

    if (typeof result.detail === 'string') {
      return result.detail;
    }

    if (Array.isArray(result.detail)) {
      return result.detail
        .map((item) => item.msg || JSON.stringify(item))
        .join(', ');
    }

    if (result.detail && typeof result.detail === 'object') {
      return JSON.stringify(result.detail, null, 2);
    }

    if (typeof result.message === 'string') {
      return result.message;
    }

    if (typeof result.error === 'string') {
      return result.error;
    }

    return 'Failed to process KYC verification.';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.customer_id.trim() || !formData.full_name.trim()) {
      setResponse({
        status: 'error',
        error_type: 'validation_error',
        message: 'Missing required fields',
        details: 'Please fill in Customer ID and Full Name.',
      });
      return;
    }

    if (!formData.id_document || !formData.selfie) {
      setResponse({
        status: 'error',
        error_type: 'upload_error',
        message: 'Missing required files',
        details: 'Please upload both ID document and selfie images.',
      });
      return;
    }

    setLoading(true);
    setResponse(null);

    const submitData = new FormData();
    submitData.append('customer_id', formData.customer_id);
    submitData.append('full_name', formData.full_name);
    submitData.append('id_document', formData.id_document);
    submitData.append('selfie', formData.selfie);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    try {
      const apiResponse = await fetch('/api/kyc/initiate', {
        method: 'POST',
        body: submitData,
        headers: {
          Accept: 'application/json',
        },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      const responseText = await apiResponse.text();

      let result = null;

      try {
        result = responseText ? JSON.parse(responseText) : null;
      } catch (parseError) {
        console.error('Backend returned non-JSON response:', responseText);

        throw new Error(
          `Backend returned invalid response: ${responseText || 'Empty response'}`
        );
      }

      console.log('Backend response:', result);

      if (!apiResponse.ok) {
        const backendError = getBackendErrorMessage(result);
        throw new Error(backendError);
      }

      if (!result || typeof result !== 'object') {
        throw new Error('Invalid response received from backend.');
      }

      setResponse(result);
    } catch (error) {
      console.error('KYC submit error:', error);

      const errorMessage =
        error.name === 'AbortError'
          ? 'Request timed out. The backend is taking too long to respond.'
          : error.message || 'An error occurred while processing your request.';

      setResponse({
        status: 'error',
        error_type: 'system_error',
        message: errorMessage,
        details: errorMessage,
      });
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          KYC Verification
        </Typography>

        {!response && (
          <Box component="form" onSubmit={handleSubmit} noValidate>
            <TextField
              margin="normal"
              required
              fullWidth
              id="customer_id"
              label="Customer ID"
              name="customer_id"
              value={formData.customer_id}
              onChange={handleInputChange}
            />

            <TextField
              margin="normal"
              required
              fullWidth
              id="full_name"
              label="Full Name"
              name="full_name"
              value={formData.full_name}
              onChange={handleInputChange}
            />

            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                ID Document
              </Typography>
              <input
                accept="image/*"
                type="file"
                name="id_document"
                onChange={handleFileChange}
                required
              />
            </Box>

            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                Selfie
              </Typography>
              <input
                accept="image/*"
                type="file"
                name="selfie"
                onChange={handleFileChange}
                required
              />
            </Box>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} /> : 'Submit KYC'}
            </Button>
          </Box>
        )}

        {response && (
          <KYCResponse
            response={response}
            onReset={() => {
              setResponse(null);
              setFormData({
                customer_id: '',
                full_name: '',
                id_document: null,
                selfie: null,
              });
            }}
          />
        )}
      </Paper>
    </Container>
  );
};

export default KYCForm;