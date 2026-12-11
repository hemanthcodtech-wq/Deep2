import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import {
  CheckCircle2,
  CloudUpload,
  ExternalLink,
  Film,
  ImagePlus,
  Images,
  Link2,
  Loader2,
  LogOut,
  Pencil,
  Plus,
  Save,
  Trash2,
  Video,
  X,
} from 'lucide-react';
import BrandLogo from '../components/common/BrandLogo';
import SeoHead from '../components/common/SeoHead';
import { BLOG_CATEGORIES } from '../data/blogs';
import {
  createAdminBlog,
  deleteAdminBlog,
  deleteAdminMedia,
  fetchAdminBlogs,
  fetchUploadStatus,
  getStoredAdminUser,
  logoutAdmin,
  updateAdminBlog,
  uploadAdminMedia,
} from '../api/adminApi';

const blogSchema = z.object({
  title: z.string().trim().min(5, 'Enter a post title (at least 5 characters).'),
  category: z.string().min(1, 'Select a category.'),
  image: z.string().trim().min(1, 'Upload a featured photo using Cloudinary.'),
  excerpt: z.string().trim().min(15, 'Enter a short summary excerpt.'),
  introduction: z.string().trim().min(20, 'Enter the opening paragraph.'),
  videoUrl: z.string().trim().optional(),
  videoDuration: z.string().trim().optional(),
});

export default function AdminBlogs() {
  const navigate = useNavigate();
  const user = getStoredAdminUser();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingPostId, setEditingPostId] = useState(null);
  const [cloudinaryReady, setCloudinaryReady] = useState(null);

  const [featuredUploading, setFeaturedUploading] = useState(false);
  const [featuredProgress, setFeaturedProgress] = useState(0);
  const [featuredPublicId, setFeaturedPublicId] = useState('');
  const [featuredDragOver, setFeaturedDragOver] = useState(false);
  const [showFeaturedUrlInput, setShowFeaturedUrlInput] = useState(false);

  const [videoUploading, setVideoUploading] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoPublicId, setVideoPublicId] = useState('');
  const [videoPosterUrl, setVideoPosterUrl] = useState('');
  const [videoDragOver, setVideoDragOver] = useState(false);
  const [showVideoUrlInput, setShowVideoUrlInput] = useState(false);

  const [galleryUploading, setGalleryUploading] = useState(false);
  const [galleryItems, setGalleryItems] = useState([]); // { url, publicId }
  const [galleryDragOver, setGalleryDragOver] = useState(false);

  const featuredInputRef = useRef(null);
  const videoInputRef = useRef(null);
  const galleryInputRef = useRef(null);

  useEffect(() => {
    let active = true;

    async function loadInitial() {
      try {
        const [list, uploadStatus] = await Promise.all([fetchAdminBlogs(), fetchUploadStatus()]);
        if (!active) return;
        setPosts(list);
        setCloudinaryReady(uploadStatus.configured);
      } catch (err) {
        if (active) toast.error(err?.message || 'Unable to load posts.');
      } finally {
        if (active) setLoading(false);
      }
    }

    loadInitial();
    return () => {
      active = false;
    };
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(blogSchema),
    defaultValues: {
      title: '',
      category: 'Cleaning Tips',
      image: '',
      excerpt: '',
      introduction: '',
      videoUrl: '',
      videoDuration: '',
    },
  });

  const currentImage = watch('image');
  const currentVideoUrl = watch('videoUrl');

  const uploadFeaturedFile = async (file) => {
    if (!file) return;
    setFeaturedUploading(true);
    setFeaturedProgress(0);
    try {
      const asset = await uploadAdminMedia(file, {
        onProgress: (pct) => setFeaturedProgress(pct),
      });
      if (featuredPublicId && featuredPublicId !== asset.publicId) {
        deleteAdminMedia({ publicId: featuredPublicId, resourceType: 'image' });
      }
      setFeaturedPublicId(asset.publicId || '');
      setValue('image', asset.url, { shouldValidate: true, shouldDirty: true });
      toast.success('Featured photo uploaded to Cloudinary.');
    } catch (err) {
      toast.error(err?.message || 'Image upload failed.');
    } finally {
      setFeaturedUploading(false);
      setFeaturedProgress(0);
    }
  };

  const handleFeaturedInputChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    uploadFeaturedFile(file);
  };

  const handleRemoveFeatured = () => {
    if (featuredPublicId) {
      deleteAdminMedia({ publicId: featuredPublicId, resourceType: 'image' });
    }
    setFeaturedPublicId('');
    setValue('image', '', { shouldValidate: true, shouldDirty: true });
  };

  const uploadVideoFile = async (file) => {
    if (!file) return;
    setVideoUploading(true);
    setVideoProgress(0);
    try {
      const asset = await uploadAdminMedia(file, {
        onProgress: (pct) => setVideoProgress(pct),
      });
      if (videoPublicId && videoPublicId !== asset.publicId) {
        deleteAdminMedia({ publicId: videoPublicId, resourceType: 'video' });
      }
      setVideoPublicId(asset.publicId || '');
      setValue('videoUrl', asset.url, { shouldValidate: true, shouldDirty: true });
      if (asset.formattedDuration) {
        setValue('videoDuration', asset.formattedDuration, { shouldDirty: true });
      }
      if (asset.posterUrl) {
        setVideoPosterUrl(asset.posterUrl);
      }
      toast.success('Video uploaded to Cloudinary.');
    } catch (err) {
      toast.error(err?.message || 'Video upload failed.');
    } finally {
      setVideoUploading(false);
      setVideoProgress(0);
    }
  };

  const handleVideoInputChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    uploadVideoFile(file);
  };

  const handleRemoveVideo = () => {
    if (videoPublicId) {
      deleteAdminMedia({ publicId: videoPublicId, resourceType: 'video' });
    }
    setVideoPublicId('');
    setVideoPosterUrl('');
    setValue('videoUrl', '', { shouldDirty: true });
    setValue('videoDuration', '', { shouldDirty: true });
  };

  const uploadGalleryFiles = async (files) => {
    if (!files || files.length === 0) return;
    setGalleryUploading(true);
    const added = [];
    try {
      for (const file of files) {
        const asset = await uploadAdminMedia(file);
        added.push({ url: asset.url, publicId: asset.publicId || '' });
      }
      setGalleryItems((prev) => [...prev, ...added]);
      toast.success(
        added.length === 1
          ? 'Gallery photo uploaded to Cloudinary.'
          : `${added.length} gallery photos uploaded to Cloudinary.`
      );
    } catch (err) {
      toast.error(err?.message || 'Gallery upload failed.');
    } finally {
      setGalleryUploading(false);
    }
  };

  const handleGalleryInputChange = (event) => {
    const files = Array.from(event.target.files || []);
    event.target.value = '';
    uploadGalleryFiles(files);
  };

  const handleRemoveGalleryItem = (indexToRemove) => {
    const target = galleryItems[indexToRemove];
    if (target?.publicId) {
      deleteAdminMedia({ publicId: target.publicId, resourceType: 'image' });
    }
    setGalleryItems((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const resetEditor = () => {
    reset({
      title: '',
      category: 'Cleaning Tips',
      image: '',
      excerpt: '',
      introduction: '',
      videoUrl: '',
      videoDuration: '',
    });
    setEditingPostId(null);
    setFeaturedPublicId('');
    setVideoPublicId('');
    setVideoPosterUrl('');
    setGalleryItems([]);
    setShowFeaturedUrlInput(false);
    setShowVideoUrlInput(false);
  };

  const handleStartEdit = (post) => {
    setEditingPostId(post.id);
    reset({
      title: post.title || '',
      category: post.category || 'Cleaning Tips',
      image: post.image || '',
      excerpt: post.excerpt || '',
      introduction: post.introduction || '',
      videoUrl: post.video?.src || '',
      videoDuration: post.videoDuration || post.video?.duration || '',
    });
    setFeaturedPublicId('');
    setVideoPublicId('');
    setVideoPosterUrl(post.video?.poster || '');
    setGalleryItems(
      Array.isArray(post.gallery)
        ? post.gallery.map((g) => ({ url: g.src, publicId: '' })).filter((g) => g.url)
        : []
    );
    setShowFeaturedUrlInput(false);
    setShowVideoUrlInput(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const onCreate = async (values) => {
    try {
      const gallery = galleryItems.map((item) => ({
        src: item.url,
        alt: values.title,
        caption: '',
      }));

      const slug = values.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

      const hasVideo = Boolean(values.videoUrl);
      const payload = {
        title: values.title,
        slug,
        category: values.category,
        image: values.image,
        excerpt: values.excerpt,
        introduction: values.introduction,
        isVideo: hasVideo,
        videoDuration: hasVideo && values.videoDuration ? values.videoDuration : null,
        video: hasVideo
          ? {
              src: values.videoUrl,
              poster: videoPosterUrl || values.image,
              duration: values.videoDuration || null,
              caption: values.excerpt,
            }
          : null,
        gallery,
        sections: [
          {
            id: 'overview',
            heading: 'Key Takeaways',
            paragraphs: [values.introduction],
          },
        ],
      };

      if (editingPostId) {
        const updated = await updateAdminBlog(editingPostId, payload);
        toast.success('Blog post updated!');
        if (updated) {
          setPosts((prev) => prev.map((p) => (p.id === editingPostId ? updated : p)));
        }
      } else {
        const created = await createAdminBlog(payload);
        toast.success('Blog post published!');
        if (created) setPosts((prev) => [created, ...prev]);
      }

      resetEditor();
    } catch (err) {
      toast.error(err?.message || 'Failed to save post.');
    }
  };

  const onDelete = async (id) => {
    try {
      await deleteAdminBlog(id);
      setPosts((prev) => prev.filter((p) => p.id !== id));
      if (editingPostId === id) resetEditor();
      toast.success('Post deleted.');
    } catch (err) {
      toast.error(err?.message || 'Failed to delete post.');
    }
  };

  const handleLogout = async () => {
    await logoutAdmin();
    toast.success('Signed out.');
    navigate('/admin/login', { replace: true });
  };

  const inputCls =
    'w-full rounded-xl border border-[#E4E7EC] bg-white px-4 py-2.5 text-sm text-[#101828] focus:border-[#268C08] focus:outline-none';

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <SeoHead title="Admin Blog Manager" noIndex />

      <header className="border-b border-[#E4E7EC] bg-white">
        <div className="container-prime flex h-18 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <BrandLogo size="sm" />
            <span className="hidden rounded-full bg-[#F0F9E7] px-3 py-1 text-xs font-bold text-[#155D08] sm:inline-block">
              Admin Blog Studio
            </span>
          </div>

          <div className="flex items-center gap-3">
            {user?.email && (
              <span className="hidden text-xs font-medium text-[#667085] md:inline">
                {user.email}
              </span>
            )}
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E4E7EC] px-3.5 py-2 text-xs font-semibold text-[#061C35] hover:bg-[#F5F7FA]"
            >
              <span>View Customer Blog</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#061C35] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#073B70]"
            >
              <LogOut className="h-3.5 w-3.5 text-[#8CD923]" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="container-prime py-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Publish New Post with Multer + Cloudinary Uploads */}
          <div className="rounded-3xl border border-[#E4E7EC] bg-white p-6 shadow-xs lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h1 className="font-display text-xl font-extrabold text-[#061C35]">
                  Publish Blog Article (Photos & Video)
                </h1>
                <p className="mt-1 text-xs text-[#667085]">
                  Files upload securely via Multer to Cloudinary and publish directly to{' '}
                  <strong>/blog</strong>.
                </p>
              </div>

              {cloudinaryReady !== null && (
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    cloudinaryReady
                      ? 'bg-[#F0F9E7] text-[#155D08]'
                      : 'border border-amber-200 bg-amber-50 text-amber-800'
                  }`}
                >
                  <CloudUpload className="h-3.5 w-3.5" />
                  <span>{cloudinaryReady ? 'Cloudinary Connected' : 'Cloudinary Keys Needed'}</span>
                </span>
              )}
            </div>

            {cloudinaryReady === false && (
              <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
                Add <code>CLOUDINARY_CLOUD_NAME</code>, <code>CLOUDINARY_API_KEY</code>, and{' '}
                <code>CLOUDINARY_API_SECRET</code> in <code>server/.env</code> and restart the
                server to enable Multer + Cloudinary uploads.
              </div>
            )}

            <form onSubmit={handleSubmit(onCreate)} className="mt-6 space-y-5">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#061C35]">Title *</label>
                <input type="text" className={inputCls} {...register('title')} />
                {errors.title && <p className="mt-1 text-xs text-red-600">{errors.title.message}</p>}
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#061C35]">Category *</label>
                <select className={inputCls} {...register('category')}>
                  {BLOG_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Featured Photo — Multer + Cloudinary Dropzone */}
              <div className="rounded-2xl border border-[#E4E7EC] bg-[#F5F7FA] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-[#061C35]">
                    <ImagePlus className="h-4 w-4 text-[#268C08]" />
                    <span>Featured Photo (Cloudinary) *</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowFeaturedUrlInput((prev) => !prev)}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#667085] hover:text-[#061C35]"
                  >
                    <Link2 className="h-3 w-3" />
                    <span>{showFeaturedUrlInput ? 'Hide URL field' : 'Or paste URL'}</span>
                  </button>
                </div>

                <input
                  ref={featuredInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
                  className="hidden"
                  onChange={handleFeaturedInputChange}
                />

                {!currentImage ? (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => !featuredUploading && featuredInputRef.current?.click()}
                    onKeyDown={(e) => {
                      if ((e.key === 'Enter' || e.key === ' ') && !featuredUploading) {
                        e.preventDefault();
                        featuredInputRef.current?.click();
                      }
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setFeaturedDragOver(true);
                    }}
                    onDragLeave={() => setFeaturedDragOver(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setFeaturedDragOver(false);
                      uploadFeaturedFile(e.dataTransfer.files?.[0]);
                    }}
                    className={`mt-2.5 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-7 text-center transition-colors ${
                      featuredDragOver
                        ? 'border-[#268C08] bg-[#F0F9E7]'
                        : 'border-[#D0D5DD] bg-white hover:border-[#268C08]'
                    }`}
                  >
                    {featuredUploading ? (
                      <>
                        <Loader2 className="h-7 w-7 animate-spin text-[#268C08]" />
                        <p className="mt-2 text-xs font-semibold text-[#061C35]">
                          Uploading to Cloudinary... {featuredProgress}%
                        </p>
                      </>
                    ) : (
                      <>
                        <CloudUpload className="h-7 w-7 text-[#268C08]" />
                        <p className="mt-2 text-xs font-semibold text-[#061C35]">
                          Click or drag a featured photo here
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#667085]">
                          JPG, PNG, WebP, AVIF or GIF (max 100 MB)
                        </p>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="mt-3 overflow-hidden rounded-xl border border-[#E4E7EC] bg-white">
                    <div className="relative">
                      <img
                        src={currentImage}
                        alt="Featured preview"
                        className="h-44 w-full object-cover"
                      />
                      {featuredUploading && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-xs font-semibold text-white">
                          <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#8CD923]" />
                          Uploading {featuredProgress}%
                        </div>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E4E7EC] px-3 py-2">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#155D08]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#268C08]" />
                        <span>
                          {currentImage.includes('res.cloudinary.com')
                            ? 'Stored on Cloudinary'
                            : 'Image Selected'}
                        </span>
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={featuredUploading}
                          onClick={() => featuredInputRef.current?.click()}
                          className="rounded-lg border border-[#E4E7EC] px-2.5 py-1 text-[11px] font-semibold text-[#061C35] hover:bg-[#F5F7FA]"
                        >
                          Replace Photo
                        </button>
                        <button
                          type="button"
                          disabled={featuredUploading}
                          onClick={handleRemoveFeatured}
                          className="rounded-lg border border-red-200 px-2.5 py-1 text-[11px] font-semibold text-red-600 hover:bg-red-50"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {showFeaturedUrlInput && (
                  <input
                    type="text"
                    placeholder="https://res.cloudinary.com/..."
                    className={`${inputCls} mt-2.5`}
                    {...register('image')}
                  />
                )}
                {errors.image && <p className="mt-1.5 text-xs text-red-600">{errors.image.message}</p>}
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#061C35]">Excerpt *</label>
                <textarea rows={2} className={inputCls} {...register('excerpt')} />
                {errors.excerpt && (
                  <p className="mt-1 text-xs text-red-600">{errors.excerpt.message}</p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#061C35]">
                  Article Body / Introduction *
                </label>
                <textarea rows={4} className={inputCls} {...register('introduction')} />
                {errors.introduction && (
                  <p className="mt-1 text-xs text-red-600">{errors.introduction.message}</p>
                )}
              </div>

              {/* Video & Photo Gallery — Multer + Cloudinary Uploaders */}
              <div className="space-y-4 rounded-2xl border border-[#E4E7EC] bg-[#F5F7FA] p-4">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="flex items-center gap-1.5 text-xs font-semibold text-[#061C35]">
                      <Film className="h-4 w-4 text-[#268C08]" />
                      <span>Video Walkthrough (Cloudinary — Optional)</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowVideoUrlInput((prev) => !prev)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#667085] hover:text-[#061C35]"
                    >
                      <Link2 className="h-3 w-3" />
                      <span>{showVideoUrlInput ? 'Hide URL field' : 'Or paste URL'}</span>
                    </button>
                  </div>

                  <input
                    ref={videoInputRef}
                    type="file"
                    accept="video/mp4,video/webm,video/quicktime"
                    className="hidden"
                    onChange={handleVideoInputChange}
                  />

                  {!currentVideoUrl ? (
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => !videoUploading && videoInputRef.current?.click()}
                      onKeyDown={(e) => {
                        if ((e.key === 'Enter' || e.key === ' ') && !videoUploading) {
                          e.preventDefault();
                          videoInputRef.current?.click();
                        }
                      }}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setVideoDragOver(true);
                      }}
                      onDragLeave={() => setVideoDragOver(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setVideoDragOver(false);
                        uploadVideoFile(e.dataTransfer.files?.[0]);
                      }}
                      className={`mt-2.5 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-5 text-center transition-colors ${
                        videoDragOver
                          ? 'border-[#268C08] bg-[#F0F9E7]'
                          : 'border-[#D0D5DD] bg-white hover:border-[#268C08]'
                      }`}
                    >
                      {videoUploading ? (
                        <>
                          <Loader2 className="h-6 w-6 animate-spin text-[#268C08]" />
                          <p className="mt-1.5 text-xs font-semibold text-[#061C35]">
                            Uploading video to Cloudinary... {videoProgress}%
                          </p>
                        </>
                      ) : (
                        <>
                          <Video className="h-6 w-6 text-[#268C08]" />
                          <p className="mt-1.5 text-xs font-semibold text-[#061C35]">
                            Click or drag an MP4, WebM or MOV video here
                          </p>
                        </>
                      )}
                    </div>
                  ) : (
                    <div className="mt-2.5 overflow-hidden rounded-xl border border-[#E4E7EC] bg-white">
                      <video
                        src={currentVideoUrl}
                        poster={videoPosterUrl || currentImage || undefined}
                        controls
                        playsInline
                        preload="metadata"
                        className="aspect-video max-h-48 w-full bg-black"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E4E7EC] px-3 py-2">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#155D08]">
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#268C08]" />
                            <span>Video Ready</span>
                          </span>
                          <input
                            type="text"
                            placeholder="Duration (e.g. 0:15)"
                            className="w-28 rounded-lg border border-[#E4E7EC] px-2 py-1 text-[11px] text-[#061C35]"
                            {...register('videoDuration')}
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={videoUploading}
                            onClick={() => videoInputRef.current?.click()}
                            className="rounded-lg border border-[#E4E7EC] px-2.5 py-1 text-[11px] font-semibold text-[#061C35] hover:bg-[#F5F7FA]"
                          >
                            Replace
                          </button>
                          <button
                            type="button"
                            disabled={videoUploading}
                            onClick={handleRemoveVideo}
                            className="rounded-lg border border-red-200 px-2.5 py-1 text-[11px] font-semibold text-red-600 hover:bg-red-50"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {showVideoUrlInput && (
                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      <input
                        type="text"
                        placeholder="https://res.cloudinary.com/.../video.mp4"
                        className={`${inputCls} sm:col-span-2`}
                        {...register('videoUrl')}
                      />
                      <input
                        type="text"
                        placeholder="Duration (0:15)"
                        className={inputCls}
                        {...register('videoDuration')}
                      />
                    </div>
                  )}
                </div>

                {/* Multi-Photo Gallery Dropzone */}
                <div className="border-t border-[#E4E7EC] pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="flex items-center gap-1.5 text-xs font-semibold text-[#061C35]">
                      <Images className="h-4 w-4 text-[#268C08]" />
                      <span>Photo Gallery (Cloudinary Multi-Upload — Optional)</span>
                    </label>
                    <button
                      type="button"
                      disabled={galleryUploading}
                      onClick={() => galleryInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#268C08] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#155D08] disabled:opacity-60"
                    >
                      {galleryUploading ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          <span>Uploading...</span>
                        </>
                      ) : (
                        <>
                          <CloudUpload className="h-3.5 w-3.5" />
                          <span>Add Photos</span>
                        </>
                      )}
                    </button>
                  </div>

                  <input
                    ref={galleryInputRef}
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
                    className="hidden"
                    onChange={handleGalleryInputChange}
                  />

                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => !galleryUploading && galleryInputRef.current?.click()}
                    onKeyDown={(e) => {
                      if ((e.key === 'Enter' || e.key === ' ') && !galleryUploading) {
                        e.preventDefault();
                        galleryInputRef.current?.click();
                      }
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setGalleryDragOver(true);
                    }}
                    onDragLeave={() => setGalleryDragOver(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setGalleryDragOver(false);
                      uploadGalleryFiles(Array.from(e.dataTransfer.files || []));
                    }}
                    className={`mt-2.5 flex cursor-pointer items-center justify-center rounded-xl border-2 border-dashed px-4 py-4 text-center transition-colors ${
                      galleryDragOver
                        ? 'border-[#268C08] bg-[#F0F9E7]'
                        : 'border-[#D0D5DD] bg-white hover:border-[#268C08]'
                    }`}
                  >
                    <p className="text-xs text-[#667085]">
                      {galleryUploading
                        ? 'Uploading selected gallery photos to Cloudinary...'
                        : 'Click or drag multiple before/after photos here'}
                    </p>
                  </div>

                  {galleryItems.length > 0 && (
                    <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                      {galleryItems.map((item, idx) => (
                        <div
                          key={`${item.url}-${idx}`}
                          className="group relative overflow-hidden rounded-xl border border-[#E4E7EC] bg-white"
                        >
                          <img
                            src={item.url}
                            alt={`Gallery item ${idx + 1}`}
                            className="h-20 w-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveGalleryItem(idx)}
                            aria-label={`Remove gallery image ${idx + 1}`}
                            className="absolute top-1 right-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-white hover:bg-red-600"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting || featuredUploading || videoUploading || galleryUploading}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#268C08] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#155D08] disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : editingPostId ? (
                    <Save className="h-4 w-4" />
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                  <span>{editingPostId ? 'Save Changes' : 'Publish Post'}</span>
                </button>
                {editingPostId && (
                  <button
                    type="button"
                    onClick={resetEditor}
                    className="inline-flex min-h-[46px] items-center rounded-xl border border-[#E4E7EC] bg-white px-5 py-2.5 text-sm font-semibold text-[#061C35] hover:bg-[#F5F7FA]"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Existing API Posts */}
          <div className="rounded-3xl border border-[#E4E7EC] bg-white p-6 shadow-xs lg:col-span-5">
            <h2 className="font-display text-lg font-bold text-[#061C35]">
              Published Blog Posts ({posts.length})
            </h2>
            {loading ? (
              <p className="mt-4 text-sm text-[#667085]">Loading...</p>
            ) : posts.length === 0 ? (
              <p className="mt-4 text-sm text-[#667085]">
                No blog posts published yet. Publish your first article here to display it live on{' '}
                <strong>/blog</strong>.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {posts.map((post) => (
                  <li
                    key={post.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#E4E7EC] bg-[#F5F7FA] p-3.5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      {post.image && (
                        <img
                          src={post.image}
                          alt={post.title}
                          className="h-11 w-14 shrink-0 rounded-lg object-cover"
                        />
                      )}
                      <div className="min-w-0">
                        <div className="truncate font-display text-sm font-bold text-[#061C35]">
                          {post.title}
                        </div>
                        <div className="text-xs text-[#667085]">
                          {post.category}
                          {post.isVideo ? ' • Video' : ''}
                          {post.gallery?.length ? ` • ${post.gallery.length} Photos` : ''}
                        </div>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleStartEdit(post)}
                        aria-label={`Edit ${post.title}`}
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E4E7EC] bg-white text-[#061C35] hover:border-[#268C08] hover:text-[#268C08]"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(post.id)}
                        aria-label={`Delete ${post.title}`}
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-red-200 bg-white text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
