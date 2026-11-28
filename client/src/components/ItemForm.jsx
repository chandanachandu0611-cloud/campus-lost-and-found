import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ITEM_CATEGORIES,
  ITEM_STATUSES,
  ITEM_TYPES,
} from '../constants/itemOptions.js';
import {
  captureVideoFrame,
  compressImageFile,
} from '../utils/imageUtils.js';

const INITIAL_VALUES = {
  title: '',
  description: '',
  type: 'Lost',
  category: 'Other',
  location: '',
  contactInfo: '',
  status: 'Open',
  image: '',
};

function validateFields(values) {
  const errors = {};

  if (!values.title.trim()) {
    errors.title = 'Enter a short title for the item.';
  } else if (values.title.trim().length < 3) {
    errors.title = 'Title must be at least 3 characters.';
  }

  if (!ITEM_TYPES.includes(values.type)) {
    errors.type = 'Select whether the item was Lost or Found.';
  }

  if (!ITEM_CATEGORIES.includes(values.category)) {
    errors.category = 'Choose a valid category.';
  }

  if (!values.location.trim()) {
    errors.location = 'Enter where the item was lost or found.';
  }

  if (!values.contactInfo.trim()) {
    errors.contactInfo = 'Provide an email, phone number, or desk to contact.';
  } else if (values.contactInfo.trim().length < 4) {
    errors.contactInfo = 'Contact information looks too short.';
  }

  if (!values.description.trim()) {
    errors.description = 'Add a brief description (color, brand, identifying details).';
  } else if (values.description.trim().length < 8) {
    errors.description = 'Description must be at least 8 characters.';
  }

  return errors;
}

function getCameraErrorMessage(error) {
  if (!error) return 'Could not access the camera.';
  if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
    return 'Camera permission was denied. Allow camera access in your browser settings or upload a photo instead.';
  }
  if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
    return 'No camera was detected on this device. Please upload a photo instead.';
  }
  if (error.name === 'NotReadableError' || error.name === 'TrackStartError') {
    return 'Camera is currently in use by another application.';
  }
  return error.message || 'Unable to start the camera.';
}

export default function ItemForm({
  editingItem,
  onSubmit,
  onCancelEdit,
  isSubmitting,
}) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [photoError, setPhotoError] = useState('');
  const [isProcessingPhoto, setIsProcessingPhoto] = useState(false);
  const [cameraStream, setCameraStream] = useState(null);

  const formRef = useRef(null);
  const titleInputRef = useRef(null);
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraStream(null);
  }, []);

  useEffect(() => {
    if (cameraStream && videoRef.current) {
      videoRef.current.srcObject = cameraStream;
    }
  }, [cameraStream]);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    stopCamera();
    setPhotoError('');

    if (editingItem) {
      setValues({
        title: editingItem.title || '',
        description: editingItem.description || '',
        type: editingItem.type || 'Lost',
        category: editingItem.category || 'Other',
        location: editingItem.location || '',
        contactInfo: editingItem.contactInfo || '',
        status: editingItem.status || 'Open',
        image: editingItem.image || '',
      });
      setTouched({});
      setErrors({});
      titleInputRef.current?.focus();
    } else {
      setValues(INITIAL_VALUES);
      setTouched({});
      setErrors({});
    }
  }, [editingItem, stopCamera]);

  function handleChange(event) {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (touched[name]) {
      const nextErrors = validateFields(nextValues);
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
    }
  }

  function handleBlur(event) {
    const { name } = event.target;
    if (!name) return;

    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErrors = validateFields(values);
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
  }

  async function handleFileSelect(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    stopCamera();
    setPhotoError('');
    setIsProcessingPhoto(true);

    try {
      const compressed = await compressImageFile(file);
      setValues((prev) => ({ ...prev, image: compressed }));
    } catch (error) {
      setPhotoError(error.message || 'Failed to process the selected image.');
    } finally {
      setIsProcessingPhoto(false);
    }
  }

  async function handleOpenCamera() {
    setPhotoError('');

    if (!navigator.mediaDevices?.getUserMedia) {
      setPhotoError(
        'Live camera capture is not supported in this browser or context. Please upload a photo instead.'
      );
      return;
    }

    stopCamera();

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      streamRef.current = stream;
      setCameraStream(stream);
    } catch (error) {
      setPhotoError(getCameraErrorMessage(error));
    }
  }

  function handleCapturePhoto() {
    setPhotoError('');
    try {
      const compressed = captureVideoFrame(videoRef.current);
      setValues((prev) => ({ ...prev, image: compressed }));
      stopCamera();
    } catch (error) {
      setPhotoError(error.message || 'Failed to capture photo.');
    }
  }

  function handleRemovePhoto() {
    setPhotoError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setValues((prev) => ({ ...prev, image: '' }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateFields(values);
    const allTouched = {
      title: true,
      type: true,
      category: true,
      location: true,
      contactInfo: true,
      description: true,
    };
    setTouched(allTouched);
    setErrors(validationErrors);

    const firstErrorKey = Object.keys(validationErrors)[0];
    if (firstErrorKey) {
      const target = formRef.current?.querySelector(`[name="${firstErrorKey}"]`);
      target?.focus();
      return;
    }

    stopCamera();

    const payload = {
      title: values.title.trim(),
      description: values.description.trim(),
      type: values.type,
      category: values.category,
      location: values.location.trim(),
      contactInfo: values.contactInfo.trim(),
      image: values.image || '',
      ...(editingItem ? { status: values.status } : {}),
    };

    const succeeded = await onSubmit(payload);
    if (succeeded && !editingItem) {
      setValues(INITIAL_VALUES);
      setTouched({});
      setErrors({});
      setPhotoError('');
    }
  }

  return (
    <section className="form-card" aria-labelledby="item-form-heading">
      <div className="form-card__header">
        <h2 id="item-form-heading">
          {editingItem ? 'Edit Item Report' : 'Report Lost or Found Item'}
        </h2>
        <p className="form-card__subtitle">
          {editingItem
            ? 'Update item details or mark its status below.'
            : 'Share clear details so the owner or finder can reach you quickly.'}
        </p>
      </div>

      <form
        ref={formRef}
        aria-labelledby="item-form-heading"
        onSubmit={handleSubmit}
        noValidate
      >
        <fieldset className="form-fieldset">
          <legend>
            Report Type <span aria-hidden="true">*</span>
          </legend>
          <div className="radio-group">
            {ITEM_TYPES.map((itemType) => (
              <label key={itemType} className="radio-pill">
                <input
                  type="radio"
                  name="type"
                  value={itemType}
                  checked={values.type === itemType}
                  onChange={handleChange}
                />
                <span>{itemType}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="form-field">
          <label htmlFor="item-title">
            Item Title <span aria-hidden="true">*</span>
          </label>
          <input
            ref={titleInputRef}
            id="item-title"
            name="title"
            type="text"
            required
            value={values.title}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="e.g., Blue Hydro Flask or Student ID Card"
            aria-invalid={errors.title ? 'true' : 'false'}
            aria-describedby={errors.title ? 'item-title-error' : undefined}
          />
          {errors.title && (
            <p id="item-title-error" className="field-error">
              <span aria-hidden="true">!</span> {errors.title}
            </p>
          )}
        </div>

        <div className="form-row">
          <div className="form-field">
            <label htmlFor="item-category">Category</label>
            <select
              id="item-category"
              name="category"
              value={values.category}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={errors.category ? 'true' : 'false'}
              aria-describedby={errors.category ? 'item-category-error' : undefined}
            >
              {ITEM_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {errors.category && (
              <p id="item-category-error" className="field-error">
                <span aria-hidden="true">!</span> {errors.category}
              </p>
            )}
          </div>

          {editingItem && (
            <div className="form-field">
              <label htmlFor="item-status">Status</label>
              <select
                id="item-status"
                name="status"
                value={values.status}
                onChange={handleChange}
              >
                {ITEM_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="item-location">
            Campus Location <span aria-hidden="true">*</span>
          </label>
          <input
            id="item-location"
            name="location"
            type="text"
            required
            value={values.location}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="e.g., Main Library 2nd Floor, Science Quad"
            aria-invalid={errors.location ? 'true' : 'false'}
            aria-describedby={errors.location ? 'item-location-error' : undefined}
          />
          {errors.location && (
            <p id="item-location-error" className="field-error">
              <span aria-hidden="true">!</span> {errors.location}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="item-contact">
            Contact Info <span aria-hidden="true">*</span>
          </label>
          <span id="item-contact-hint" className="field-hint">
            Campus email, phone, or security desk extension.
          </span>
          <input
            id="item-contact"
            name="contactInfo"
            type="text"
            required
            value={values.contactInfo}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="e.g., alex.m@campus.edu"
            aria-invalid={errors.contactInfo ? 'true' : 'false'}
            aria-describedby={
              errors.contactInfo
                ? 'item-contact-hint item-contact-error'
                : 'item-contact-hint'
            }
          />
          {errors.contactInfo && (
            <p id="item-contact-error" className="field-error">
              <span aria-hidden="true">!</span> {errors.contactInfo}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="item-description">
            Description <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="item-description"
            name="description"
            rows="3"
            required
            value={values.description}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Include color, brand, stickers, or time seen..."
            aria-invalid={errors.description ? 'true' : 'false'}
            aria-describedby={
              errors.description ? 'item-description-error' : undefined
            }
          />
          {errors.description && (
            <p id="item-description-error" className="field-error">
              <span aria-hidden="true">!</span> {errors.description}
            </p>
          )}
        </div>

        <fieldset className="form-fieldset photo-fieldset">
          <legend>
            Item Photo <span className="optional-tag">(Optional)</span>
          </legend>
          <p className="field-hint">
            Upload an image or snap a quick photo. Photos are automatically resized for fast loading.
          </p>

          <div className="photo-controls">
            <label className="btn btn--secondary btn--sm file-upload-btn">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="visually-hidden"
                onChange={handleFileSelect}
                disabled={isProcessingPhoto || isSubmitting}
              />
              <span>{isProcessingPhoto ? 'Processing...' : 'Upload Photo'}</span>
            </label>

            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={handleOpenCamera}
              disabled={isProcessingPhoto || isSubmitting}
            >
              Take Photo (Camera)
            </button>
          </div>

          {photoError && (
            <p className="field-error" role="alert">
              <span aria-hidden="true">!</span> {photoError}
            </p>
          )}

          {cameraStream && (
            <div className="camera-box">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="camera-preview"
              />
              <div className="camera-box__actions">
                <button
                  type="button"
                  className="btn btn--primary btn--sm"
                  onClick={handleCapturePhoto}
                >
                  Capture
                </button>
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={stopCamera}
                >
                  Cancel Camera
                </button>
              </div>
            </div>
          )}

          {values.image && !cameraStream && (
            <div className="photo-preview">
              <img
                src={values.image}
                alt="Selected item preview"
                className="photo-preview__img"
              />
              <button
                type="button"
                className="btn btn--danger-outline btn--sm"
                onClick={handleRemovePhoto}
                disabled={isSubmitting}
              >
                Remove Photo
              </button>
            </div>
          )}
        </fieldset>

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn--primary"
            disabled={isSubmitting || isProcessingPhoto}
          >
            {isSubmitting
              ? editingItem
                ? 'Saving...'
                : 'Submitting...'
              : editingItem
                ? 'Save Changes'
                : 'Post Item'}
          </button>

          {editingItem && (
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => {
                stopCamera();
                onCancelEdit();
              }}
              disabled={isSubmitting}
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
