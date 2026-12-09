import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, Link2, Upload as UploadIcon, X } from 'lucide-react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { approveResource, uploadResource } from '../../apiCalls/admin';

// Same level values the student app uses, so uploads show up under the right level.
const LEVELS = ['100', '200', '300', '400'];

const ACCEPTED_EXTENSIONS = ['pdf', 'doc', 'docx', 'ppt', 'pptx'];
const ACCEPT_ATTR = ACCEPTED_EXTENSIONS.map((e) => `.${e}`).join(',');
// The API caps the whole request at 5 MB, form fields included.
const MAX_FILE_MB = 4.5;
const MAX_URL_LENGTH = 500;

const EMPTY_FORM = {
  title: '',
  author: '',
  course_title: '',
  level: '',
  contributors: '',
  url: '',
};

const extensionOf = (name = '') => name.split('.').pop()?.toLowerCase() ?? '';

const formatSize = (bytes) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

// Check the extension, not the MIME type: some Android and Windows setups
// report an empty type for Office files.
const fileProblem = (file) => {
  if (!ACCEPTED_EXTENSIONS.includes(extensionOf(file.name))) {
    return 'Only PDF, Word and PowerPoint files are allowed.';
  }
  if (file.size > MAX_FILE_MB * 1024 * 1024) {
    return `The file must be smaller than ${MAX_FILE_MB} MB.`;
  }
  return '';
};

const Field = ({ id, label, required, hint, children }) => (
  <div className="space-y-2">
    <Label htmlFor={id} className="text-gray-700">
      {label}
      {required && <span className="text-red-500">*</span>}
    </Label>
    {children}
    {hint && <p className="text-xs text-gray-500">{hint}</p>}
  </div>
);

const Upload = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState(EMPTY_FORM);
  const [mode, setMode] = useState('file'); // 'file' | 'link'
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [publishNow, setPublishNow] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');

  const update = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const pickFile = (candidate) => {
    if (!candidate) return;
    const problem = fileProblem(candidate);
    setError(problem);
    setFile(problem ? null : candidate);
  };

  const clearFile = () => {
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    pickFile(e.dataTransfer.files?.[0]);
  };

  const validate = () => {
    for (const [key, label] of [
      ['title', 'Title'],
      ['author', 'Author / source'],
      ['course_title', 'Course'],
      ['level', 'Level'],
    ]) {
      if (!form[key].trim()) return `${label} is required.`;
    }
    if (mode === 'file') {
      if (!file) return 'Choose a file to upload.';
      return fileProblem(file);
    }
    const url = form.url.trim();
    if (!/^https?:\/\/\S+$/i.test(url)) return 'Enter a link that starts with http:// or https://.';
    if (url.length > MAX_URL_LENGTH) return `The link must be under ${MAX_URL_LENGTH} characters.`;
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const problem = validate();
    if (problem) {
      setError(problem);
      return;
    }

    const data = new FormData();
    data.append('title', form.title.trim());
    data.append('author', form.author.trim());
    data.append('course_title', form.course_title.trim());
    data.append('level', form.level);
    if (form.contributors.trim()) data.append('contributors', form.contributors.trim());
    if (mode === 'file') data.append('file', file);
    else data.append('url', form.url.trim());

    setError('');
    setProgress(0);
    setSubmitting(true);
    try {
      const res = await uploadResource(data, setProgress);
      const id = res.data?.resource?.id;

      // New resources start as pending. An admin upload can skip its own queue.
      if (publishNow && id != null) {
        try {
          await approveResource(id);
        } catch {
          // The upload worked; only the approval failed. Say so on the list page.
          navigate('/admin/resources', {
            state: { notice: 'Uploaded, but approval failed. Approve it from the list.' },
          });
          return;
        }
      }
      navigate('/admin/resources', {
        state: { notice: publishNow ? 'Resource uploaded and published.' : 'Resource uploaded. It is waiting for approval.' },
      });
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Upload failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-100">
      <header className="flex items-center gap-3 px-6 py-4 bg-white border-b border-gray-200">
        <Link
          to="/admin/resources"
          className="text-gray-500 hover:text-blue-600"
          aria-label="Back to resources"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="text-2xl font-bold text-blue-600">Upload Resource</div>
      </header>

      <main className="flex-1 overflow-auto bg-white">
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto px-6 py-8 space-y-6" noValidate>
          {error && (
            <div role="alert" className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-md px-4 py-3">
              {error}
            </div>
          )}

          <Field id="title" label="Title" required>
            <Input id="title" value={form.title} onChange={update('title')} placeholder="e.g. Introduction to Cognitive Psychology" maxLength={200} />
          </Field>

          <div className="grid gap-6 sm:grid-cols-2">
            <Field id="course_title" label="Course" required>
              <Input id="course_title" value={form.course_title} onChange={update('course_title')} placeholder="e.g. PSY 201" maxLength={200} />
            </Field>

            <Field id="level" label="Level" required>
              <select
                id="level"
                value={form.level}
                onChange={update('level')}
                className="h-9 w-full rounded-md border border-gray-300 bg-white px-3 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="">Choose a level</option>
                {LEVELS.map((l) => (
                  <option key={l} value={l}>{l} Level</option>
                ))}
              </select>
            </Field>
          </div>

          <Field id="author" label="Author / source" required>
            <Input id="author" value={form.author} onChange={update('author')} placeholder="Who wrote or published it" maxLength={200} />
          </Field>

          <Field id="contributors" label="Contributors" hint="Optional. Separate names with commas.">
            <Input id="contributors" value={form.contributors} onChange={update('contributors')} placeholder="Ada Obi, Tunde Bello" maxLength={500} />
          </Field>

          <fieldset className="space-y-3">
            <legend className="text-sm font-medium text-gray-700">
              Content <span className="text-red-500">*</span>
            </legend>
            <div className="inline-flex rounded-lg border border-gray-200 bg-gray-50 p-1 gap-1">
              {[
                ['file', 'Upload a file', FileText],
                ['link', 'Share a link', Link2],
              ].map(([value, label, Icon]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => { setMode(value); setError(''); }}
                  aria-pressed={mode === value}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-colors ${
                    mode === value ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Icon className="h-4 w-4" /> {label}
                </button>
              ))}
            </div>

            {mode === 'file' ? (
              file ? (
                <div className="flex items-center justify-between gap-3 rounded-lg border border-gray-200 px-4 py-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <FileText className="h-5 w-5 shrink-0 text-blue-600" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{file.name}</p>
                      <p className="text-xs text-gray-500">{formatSize(file.size)}</p>
                    </div>
                  </div>
                  <button type="button" onClick={clearFile} disabled={submitting} className="text-gray-400 hover:text-red-500" aria-label="Remove file">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <label
                  htmlFor="file"
                  onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={onDrop}
                  className={`flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-6 py-10 text-center cursor-pointer transition-colors ${
                    dragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400'
                  }`}
                >
                  <UploadIcon className="h-6 w-6 text-blue-600" />
                  <span className="text-sm text-gray-700">
                    Drop a file here, or <span className="text-blue-600 underline">browse</span>
                  </span>
                  <span className="text-xs text-gray-500">PDF, Word or PowerPoint, up to {MAX_FILE_MB} MB</span>
                  <input
                    ref={fileInputRef}
                    id="file"
                    type="file"
                    accept={ACCEPT_ATTR}
                    className="sr-only"
                    onChange={(e) => pickFile(e.target.files?.[0])}
                  />
                </label>
              )
            ) : (
              <Input
                id="url"
                type="url"
                inputMode="url"
                value={form.url}
                onChange={update('url')}
                placeholder="https://"
                maxLength={MAX_URL_LENGTH}
                aria-label="Link to the resource"
              />
            )}
          </fieldset>

          <label className="flex items-start gap-3 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={publishNow}
              onChange={(e) => setPublishNow(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-blue-600"
            />
            <span>
              Publish now
              <span className="block text-xs text-gray-500">
                Students see it straight away. Untick to leave it pending for review.
              </span>
            </span>
          </label>

          {submitting && mode === 'file' && (
            <div className="space-y-1" aria-live="polite">
              <div className="h-2 w-full rounded-full bg-gray-200 overflow-hidden">
                <div className="h-full bg-blue-600 transition-[width]" style={{ width: `${progress}%` }} />
              </div>
              <p className="text-xs text-gray-500">{progress < 100 ? `Uploading… ${progress}%` : 'Saving…'}</p>
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button type="button" variant="outline" onClick={() => navigate('/admin/resources')} disabled={submitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={submitting} className="bg-blue-600 hover:bg-blue-700 text-white">
              {submitting ? 'Uploading…' : 'Upload resource'}
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default Upload;
