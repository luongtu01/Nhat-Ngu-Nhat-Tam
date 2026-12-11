import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Folder, FolderPlus, Upload, Download, Trash2, Share2,
  Lock, Shield, Search, Link2, ExternalLink, X, Check,
  ChevronRight, ChevronDown, ArrowLeft, LayoutGrid, List, Loader2, Clock, Edit3, Image as ImageIcon
} from 'lucide-react';
import {
  MEMBER_TYPE_LABELS,
  SYSTEM_ROLES,
  canUserAccessDocumentVault,
  canUserTransferVaultFiles,
  getEffectiveSystemRole,
  isAnyAdminRole,
  isSuperOrDeputy
} from '../lib/constants';
import {
  DEFAULT_VAULT_FOLDERS,
  MAX_VAULT_FILE_BYTES,
  detectFileCategory,
  formatFileSize,
  readFileAsDataUrl,
  triggerVaultFileDownload
} from '../lib/documentVaultService';

const FOLDER_COLORS = {
  indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  rose: 'bg-rose-50 text-rose-700 border-rose-200',
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  amber: 'bg-amber-50 text-amber-800 border-amber-200',
  sky: 'bg-sky-50 text-sky-700 border-sky-200'
};

const FILE_TYPE_META = {
  pdf: { label: 'PDF', badge: 'bg-rose-100 text-rose-700' },
  word: { label: 'Word', badge: 'bg-blue-100 text-blue-700' },
  excel: { label: 'Excel', badge: 'bg-emerald-100 text-emerald-700' },
  slide: { label: 'Slide', badge: 'bg-amber-100 text-amber-800' },
  image: { label: 'Ảnh', badge: 'bg-purple-100 text-purple-700' },
  audio: { label: 'Audio', badge: 'bg-cyan-100 text-cyan-700' },
  other: { label: 'Tệp', badge: 'bg-slate-100 text-slate-700' }
};

function compressVaultThumbnailFile(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type || !file.type.startsWith('image/')) {
      reject(new Error('Vui lòng chọn tệp hình ảnh hợp lệ (JPG, PNG, WebP).'));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        try {
          const size = 240;
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          const minSide = Math.min(img.width, img.height);
          const sx = (img.width - minSide) / 2;
          const sy = (img.height - minSide) / 2;
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
          resolve(canvas.toDataURL('image/jpeg', 0.78));
        } catch {
          reject(new Error('Không thể xử lý hình ảnh.'));
        }
      };
      img.onerror = () => reject(new Error('Không thể đọc hình ảnh này.'));
      img.src = String(reader.result || '');
    };
    reader.onerror = () => reject(new Error('Không thể đọc tệp từ thiết bị.'));
    reader.readAsDataURL(file);
  });
}

export function DocumentVaultSection({
  t,
  currentUser,
  users,
  vaultFolders,
  vaultFiles,
  hasMoreVaultFiles = false,
  loadingMoreVaultFiles = false,
  onLoadMoreVaultFiles,
  onCreateVaultFolder,
  onDeleteVaultFolder,
  onUploadVaultFile,
  onUpdateVaultFile,
  onDeleteVaultFile,
  onToggleVaultPermission,
  onRequestVaultAccess,
  onRespondVaultRequest,
  onShareVaultFileToWelfare,
  showToast
}) {
  const canAccess = canUserAccessDocumentVault(currentUser);
  const canTransfer = canUserTransferVaultFiles(currentUser);
  const effectiveRole = getEffectiveSystemRole(currentUser);
  const isSuperOrDeputyViewer = isSuperOrDeputy(effectiveRole);
  // Từ Admin trở lên mới có quyền duyệt / hủy cấp quyền Kho tài liệu
  const canApproveRequests =
    currentUser.systemRole === SYSTEM_ROLES.ADMIN ||
    isSuperOrDeputyViewer;
  const canDeleteAdmin = isAnyAdminRole(currentUser.systemRole);
  // CHỈ Phó Super Admin & Super Admin mới được phép Chia sẻ, Huỷ chia sẻ hoặc Chỉnh sửa tài liệu
  const canShareToWelfare = isSuperOrDeputyViewer;
  const canEditVaultDocs = isSuperOrDeputyViewer;

  const [currentFolderId, setCurrentFolderId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [viewMode, setViewMode] = useState('list');
  const VAULT_DISPLAY_STEP = 15;
  const [visibleFileLimit, setVisibleFileLimit] = useState(VAULT_DISPLAY_STEP);

  const [showNewFolder, setShowNewFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [newFolderColor, setNewFolderColor] = useState('indigo');

  const [showLinkModal, setShowLinkModal] = useState(false);
  const [linkTitle, setLinkTitle] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [linkNote, setLinkNote] = useState('');
  const [linkThumbnailUrl, setLinkThumbnailUrl] = useState('');

  const [showPermModal, setShowPermModal] = useState(false);
  const [permQuery, setPermQuery] = useState('');

  const [uploading, setUploading] = useState(false);
  const [pendingDeleteDoc, setPendingDeleteDoc] = useState(null);
  const [pendingDeleteFolder, setPendingDeleteFolder] = useState(null);
  const [pendingOpenAction, setPendingOpenAction] = useState(null); // { type: 'share_form' | 'new_folder' | 'edit_doc' | 'open_doc', doc?: object }
  const [pendingCreateFolder, setPendingCreateFolder] = useState(null);
  const [pendingShareDoc, setPendingShareDoc] = useState(null);
  const [pendingSaveLinkDoc, setPendingSaveLinkDoc] = useState(null);
  const [editingDoc, setEditingDoc] = useState(null);
  const [editDocForm, setEditDocForm] = useState({
    name: '',
    folderId: 'folder_general',
    externalUrl: '',
    note: '',
    thumbnailUrl: ''
  });
  const [pendingConfirmEditDoc, setPendingConfirmEditDoc] = useState(null);
  const [pendingVaultPermConfirm, setPendingVaultPermConfirm] = useState(null);
  const fileInputRef = useRef(null);

  const allFolders = useMemo(() => {
    const byId = new Map();
    DEFAULT_VAULT_FOLDERS.forEach((f) => byId.set(f.id, f));
    (vaultFolders || []).forEach((f) => {
      if (f?.id) byId.set(f.id, f);
    });
    return Array.from(byId.values());
  }, [vaultFolders]);

  const activeFolder = useMemo(
    () => (currentFolderId ? allFolders.find((f) => f.id === currentFolderId) || null : null),
    [allFolders, currentFolderId]
  );

  const visibleFiles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return (vaultFiles || [])
      .filter((item) => {
        if (!q && currentFolderId) {
          return (item.folderId || 'folder_general') === currentFolderId;
        }
        return true;
      })
      .filter((item) => {
        if (categoryFilter === 'all') return true;
        return (item.category || detectFileCategory(item.name, item.mimeType)) === categoryFilter;
      })
      .filter((item) => {
        if (!q) return true;
        return (
          (item.name || '').toLowerCase().includes(q) ||
          (item.note || '').toLowerCase().includes(q) ||
          (item.uploaderName || '').toLowerCase().includes(q)
        );
      });
  }, [vaultFiles, currentFolderId, categoryFilter, searchQuery]);

  useEffect(() => {
    setVisibleFileLimit(VAULT_DISPLAY_STEP);
  }, [currentFolderId, categoryFilter, searchQuery]);

  const paginatedVaultFiles = useMemo(
    () => visibleFiles.slice(0, visibleFileLimit),
    [visibleFiles, visibleFileLimit]
  );
  const remainingLocalVaultFiles = Math.max(0, visibleFiles.length - visibleFileLimit);

  const pendingVaultRequests = useMemo(
    () =>
      (users || []).filter(
        (u) =>
          u.accessStatus !== 'revoked' &&
          !u.docVaultApproved &&
          u.vaultAccessRequest?.status === 'pending'
      ),
    [users]
  );

  const eligibleUsersForGrant = useMemo(() => {
    const q = permQuery.trim().toLowerCase();
    return (users || [])
      .filter((u) => u.accessStatus !== 'revoked' && !isAnyAdminRole(u.systemRole) && u.memberType === 'teacher')
      .filter((u) => {
        if (!q) return true;
        return (
          (u.name || '').toLowerCase().includes(q) ||
          (u.username || '').toLowerCase().includes(q)
        );
      });
  }, [users, permQuery]);

  const vt = t?.vault || {
    shareDocBtn: 'Chia sẻ tài liệu',
    requestFullAccessBtn: 'Gửi yêu cầu quyền truy cập đầy đủ',
    requestPendingText: 'Đã gửi yêu cầu (chờ Phó / Super Admin duyệt)',
    approveBtn: 'Duyệt',
    rejectBtn: 'Từ chối'
  };

  const handleFilePick = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length === 0) return;

    if (!canTransfer) {
      if (showToast) {
        showToast('Bạn chưa được cấp quyền tải tài liệu lên Kho tài liệu.');
      }
      return;
    }

    setUploading(true);
    try {
      for (const file of files) {
        if (file.size > MAX_VAULT_FILE_BYTES) {
          if (showToast) {
            showToast(
              `Tệp "${file.name}" (${formatFileSize(file.size)}) vượt quá 700 KB để lưu trực tiếp. Hãy dùng nút "${vt.shareDocBtn}" cho tệp dung lượng lớn!`
            );
          }
          continue;
        }
        const dataUrl = await readFileAsDataUrl(file);
        const docItem = {
          id: 'vdoc_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
          folderId: currentFolderId || 'folder_general',
          name: file.name,
          mimeType: file.type || 'application/octet-stream',
          category: detectFileCategory(file.name, file.type),
          sizeBytes: file.size,
          dataUrl,
          externalUrl: '',
          note: '',
          uploaderId: currentUser.id,
          uploaderName: currentUser.name,
          createdAt: new Date().toISOString(),
          ts: Date.now()
        };
        await onUploadVaultFile(docItem);
      }
    } catch (err) {
      if (showToast) showToast(err?.message || 'Lỗi khi tải tệp lên Kho tài liệu.');
    } finally {
      setUploading(false);
    }
  };

  const handlePickLinkThumbnail = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const compactUrl = await compressVaultThumbnailFile(file);
      setLinkThumbnailUrl(compactUrl);
    } catch (err) {
      if (showToast) showToast(err?.message || 'Không thể chọn ảnh cho tệp.');
    }
  };

  const handlePickEditThumbnail = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const compactUrl = await compressVaultThumbnailFile(file);
      setEditDocForm((prev) => ({ ...prev, thumbnailUrl: compactUrl }));
    } catch (err) {
      if (showToast) showToast(err?.message || 'Không thể chọn ảnh cho tệp.');
    }
  };

  const handleAddExternalLink = (e) => {
    e.preventDefault();
    if (!canTransfer || !linkTitle.trim() || !linkUrl.trim()) return;
    const docItem = {
      id: 'vdoc_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      folderId: currentFolderId || 'folder_general',
      name: linkTitle.trim().slice(0, 180),
      mimeType: 'text/uri-list',
      category: detectFileCategory(linkTitle.trim(), ''),
      sizeBytes: 0,
      dataUrl: '',
      externalUrl: linkUrl.trim(),
      note: linkNote.trim(),
      thumbnailUrl: linkThumbnailUrl || '',
      uploaderId: currentUser.id,
      uploaderName: currentUser.name,
      createdAt: new Date().toISOString(),
      ts: Date.now()
    };
    setPendingSaveLinkDoc(docItem);
  };

  const handleConfirmSaveExternalLink = async () => {
    if (!pendingSaveLinkDoc || uploading) return;
    const docToSave = pendingSaveLinkDoc;
    setUploading(true);
    try {
      await onUploadVaultFile(docToSave);
      setPendingSaveLinkDoc(null);
      setLinkTitle('');
      setLinkUrl('');
      setLinkNote('');
      setLinkThumbnailUrl('');
      setShowLinkModal(false);
    } finally {
      setUploading(false);
    }
  };

  const handleOpenEditDoc = (docItem) => {
    if (!docItem || !canEditVaultDocs) return;
    setEditingDoc(docItem);
    setEditDocForm({
      name: docItem.name || '',
      folderId: docItem.folderId || 'folder_general',
      externalUrl: docItem.externalUrl || '',
      note: docItem.note || '',
      thumbnailUrl: docItem.thumbnailUrl || ''
    });
  };

  const handleSubmitEditDocForm = (e) => {
    e.preventDefault();
    if (!editingDoc || !canEditVaultDocs || !editDocForm.name.trim()) return;
    const cleanName = editDocForm.name.trim().slice(0, 180);
    const updatedDoc = {
      ...editingDoc,
      name: cleanName,
      folderId: editDocForm.folderId || 'folder_general',
      externalUrl: editingDoc.externalUrl ? editDocForm.externalUrl.trim() : (editDocForm.externalUrl.trim() || ''),
      note: editDocForm.note.trim(),
      thumbnailUrl: editDocForm.thumbnailUrl || '',
      category: detectFileCategory(cleanName, editingDoc.mimeType || ''),
      editedAt: Date.now(),
      editedBy: currentUser.name
    };
    setPendingConfirmEditDoc(updatedDoc);
  };

  const handleConfirmApplyEditDoc = async () => {
    if (!pendingConfirmEditDoc || uploading) return;
    const docToUpdate = pendingConfirmEditDoc;
    setUploading(true);
    try {
      if (onUpdateVaultFile) {
        await onUpdateVaultFile(docToUpdate);
      }
      setPendingConfirmEditDoc(null);
      setEditingDoc(null);
    } finally {
      setUploading(false);
    }
  };

  const handleCreateFolderSubmit = (e) => {
    e.preventDefault();
    if (!canTransfer || !newFolderName.trim()) return;
    setPendingCreateFolder({
      id: 'vdir_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
      name: newFolderName.trim(),
      color: newFolderColor,
      isDefault: false,
      createdBy: currentUser.name,
      createdAt: new Date().toISOString()
    });
  };

  const handleConfirmCreateFolder = async () => {
    if (!pendingCreateFolder) return;
    const folderToCreate = pendingCreateFolder;
    setPendingCreateFolder(null);
    await onCreateVaultFolder(folderToCreate);
    setNewFolderName('');
    setShowNewFolder(false);
  };

  const handleDownloadClick = (docItem) => {
    if (!canTransfer) {
      if (showToast) {
        showToast('Vui lòng gửi yêu cầu quyền truy cập đầy đủ để mở hoặc tải tài liệu.');
      }
      return;
    }
    setPendingOpenAction({ type: 'open_doc', doc: docItem });
  };

  const handleProceedPendingOpenAction = () => {
    if (!pendingOpenAction) return;
    const act = pendingOpenAction;
    setPendingOpenAction(null);
    if (act.type === 'share_form') {
      setShowLinkModal(true);
    } else if (act.type === 'new_folder') {
      setShowNewFolder(true);
    } else if (act.type === 'edit_doc' && act.doc) {
      handleOpenEditDoc(act.doc);
    } else if (act.type === 'open_doc' && act.doc) {
      const ok = triggerVaultFileDownload(act.doc);
      if (!ok && showToast) {
        showToast('Không thể mở hoặc tải xuống tệp này trên thiết bị hiện tại.');
      }
    }
  };

  const countFilesInFolder = (fid) =>
    (vaultFiles || []).filter((f) => (f.folderId || 'folder_general') === fid).length;

  if (!canAccess) {
    return null;
  }

  const isRequestPending = currentUser.vaultAccessRequest?.status === 'pending';

  return (
    <div className="space-y-4">
      <div className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-extrabold text-slate-900 text-base sm:text-lg flex items-center gap-2">
                <span className="text-xl leading-none" aria-hidden="true">📚</span>
                <span>{t?.lessons?.vaultTab || 'Kho tài liệu'}</span>
              </h3>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                {(vaultFiles || []).length} tệp
              </span>
            </div>
            <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
              Lưu trữ, sắp xếp theo thư mục, chia sẻ và tải tài liệu giảng dạy chung của Nhất Tâm.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!canTransfer && (
              isRequestPending ? (
                <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>{vt.requestPendingText}</span>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => onRequestVaultAccess && onRequestVaultAccess()}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold shadow-xs transition"
                >
                  <Shield className="w-4 h-4" />
                  <span>{vt.requestFullAccessBtn}</span>
                </button>
              )
            )}

            {canApproveRequests && (
              <button
                type="button"
                onClick={() => setShowPermModal(true)}
                className="relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold transition"
              >
                <Shield className="w-3.5 h-3.5 text-amber-300" />
                <span>Duyệt quyền truy cập</span>
                {pendingVaultRequests.length > 0 && (
                  <span className="ml-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white text-[10px] font-extrabold flex items-center justify-center">
                    {pendingVaultRequests.length}
                  </span>
                )}
              </button>
            )}

            {canTransfer && (
              <>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  onChange={handleFilePick}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold transition shadow-xs"
                >
                  {uploading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Upload className="w-3.5 h-3.5" />
                  )}
                  <span>{uploading ? 'Đang tải lên...' : 'Up tài liệu'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (showLinkModal) {
                      setShowLinkModal(false);
                    } else {
                      setPendingOpenAction({ type: 'share_form' });
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-xs"
                >
                  <Link2 className="w-3.5 h-3.5" />
                  <span>{vt.shareDocBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (showNewFolder) {
                      setShowNewFolder(false);
                    } else {
                      setPendingOpenAction({ type: 'new_folder' });
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition"
                >
                  <FolderPlus className="w-3.5 h-3.5" />
                  <span>Thư mục mới</span>
                </button>
              </>
            )}
          </div>
        </div>

        {canApproveRequests && pendingVaultRequests.length > 0 && (
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 space-y-2.5">
            <p className="text-xs font-extrabold text-amber-950 flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-amber-600" />
              <span>Yêu cầu quyền truy cập đầy đủ Kho tài liệu đang chờ duyệt ({pendingVaultRequests.length})</span>
            </p>
            <div className="space-y-2">
              {pendingVaultRequests.map((reqUser) => (
                <div
                  key={reqUser.id}
                  className="p-2.5 rounded-xl bg-white border border-amber-200 flex flex-wrap items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="font-bold text-xs sm:text-sm text-slate-900 truncate">{reqUser.name}</p>
                    <p className="text-[11px] text-slate-500">
                      @{reqUser.username} • {MEMBER_TYPE_LABELS[reqUser.memberType] || 'Giáo viên thiện nguyện'}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setPendingVaultPermConfirm({
                          user: reqUser,
                          action: 'approve_request'
                        })
                      }
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Duyệt quyền</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRespondVaultRequest && onRespondVaultRequest(reqUser.id, false)}
                      className="px-2.5 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-semibold"
                    >
                      {vt.rejectBtn}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {canTransfer && showNewFolder && (
          <form onSubmit={handleCreateFolderSubmit} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              required
              maxLength={80}
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              placeholder="Tên thư mục mới (VD: Đề thi N3 năm 2026)..."
              className="flex-1 px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm"
            />
            <select
              value={newFolderColor}
              onChange={(e) => setNewFolderColor(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm"
            >
              <option value="indigo">Xanh dương</option>
              <option value="emerald">Xanh lá</option>
              <option value="rose">Đỏ hồng</option>
              <option value="amber">Vàng cam</option>
              <option value="sky">Xanh da trời</option>
            </select>
            <div className="flex gap-1.5">
              <button type="submit" className="px-4 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold transition">
                Tạo
              </button>
              <button
                type="button"
                onClick={() => setShowNewFolder(false)}
                className="px-3 py-2 rounded-xl bg-slate-200 text-slate-700 text-xs font-semibold"
              >
                Hủy
              </button>
            </div>
          </form>
        )}

        {canTransfer && showLinkModal && (
          <form onSubmit={handleAddExternalLink} className="p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-200 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <p className="sm:col-span-2 text-xs font-extrabold text-emerald-900">
              {vt.shareDocBtn} (Google Drive, OneDrive, PDF dung lượng lớn)
            </p>
            <input
              type="text"
              required
              value={linkTitle}
              onChange={(e) => setLinkTitle(e.target.value)}
              placeholder="Tên tài liệu (VD: Giáo trình Minna I Full PDF) *"
              className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm"
            />
            <input
              type="url"
              required
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              placeholder="Đường dẫn chia sẻ (https://drive.google.com/...) *"
              className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm"
            />
            <div className="sm:col-span-2 space-y-1">
              <label className="block text-[11px] font-bold text-emerald-900">
                Mô tả chi tiết tài liệu (tùy chọn)
              </label>
              <textarea
                rows={4}
                value={linkNote}
                onChange={(e) => setLinkNote(e.target.value)}
                placeholder="Nhập mô tả chi tiết nội dung, trình độ, hướng dẫn học hoặc lưu ý sử dụng tài liệu..."
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm leading-relaxed resize-y min-h-[112px] focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div className="sm:col-span-2 flex flex-wrap items-center gap-3 p-2.5 rounded-xl bg-white/90 border border-emerald-200">
              {linkThumbnailUrl ? (
                <img
                  src={linkThumbnailUrl}
                  alt="Ảnh đại diện tệp"
                  className="w-12 h-12 rounded-xl object-cover border border-emerald-200 shrink-0"
                />
              ) : (
                <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
                  <ImageIcon className="w-5 h-5" />
                </div>
              )}
              <div className="min-w-0 flex-1 space-y-0.5">
                <p className="text-[11px] font-bold text-emerald-950">
                  Ảnh đại diện cho Tệp (tùy chọn)
                </p>
                <p className="text-[10px] text-slate-500">
                  Hiển thị trực quan thay cho biểu tượng Tệp mặc định
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <label className="cursor-pointer inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-[11px] font-bold transition">
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>{linkThumbnailUrl ? 'Đổi ảnh' : 'Chọn ảnh'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePickLinkThumbnail}
                    className="hidden"
                  />
                </label>
                {linkThumbnailUrl && (
                  <button
                    type="button"
                    onClick={() => setLinkThumbnailUrl('')}
                    className="px-2.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold transition"
                  >
                    Xoá ảnh
                  </button>
                )}
              </div>
            </div>

            <div className="sm:col-span-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowLinkModal(false);
                  setLinkThumbnailUrl('');
                }}
                className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={uploading}
                className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
              >
                Lưu vào Kho tài liệu
              </button>
            </div>
          </form>
        )}

        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm tên tài liệu, ghi chú hoặc người chia sẻ..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-2.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700"
            >
              <option value="all">Mọi định dạng</option>
              <option value="pdf">PDF</option>
              <option value="word">Word</option>
              <option value="excel">Excel</option>
              <option value="slide">Slide</option>
              <option value="image">Hình ảnh</option>
              <option value="other">Khác</option>
            </select>

            <div className="inline-flex bg-slate-100 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="Chế độ danh sách"
                className={`p-1.5 rounded-lg ${viewMode === 'list' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'}`}
              >
                <List className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Chế độ lưới"
                className={`p-1.5 rounded-lg ${viewMode === 'grid' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'}`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600 pt-0.5">
          <button
            type="button"
            onClick={() => setCurrentFolderId(null)}
            className={`hover:text-indigo-700 ${!activeFolder ? 'text-indigo-700' : ''}`}
          >
            📚 Kho tài liệu của Nhất Tâm
          </button>
          {activeFolder && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-900 truncate">{activeFolder.name}</span>
            </>
          )}
        </div>
      </div>

      {!activeFolder && !searchQuery.trim() && (
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">
            Thư mục ({allFolders.length})
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {allFolders.map((folder) => {
              const cls = FOLDER_COLORS[folder.color] || FOLDER_COLORS.indigo;
              const cnt = countFilesInFolder(folder.id);
              return (
                <div
                  key={folder.id}
                  className="bg-white/95 rounded-2xl p-3.5 border border-slate-200 hover:border-indigo-300 shadow-xs transition flex items-center justify-between gap-2.5"
                >
                  <button
                    type="button"
                    onClick={() => setCurrentFolderId(folder.id)}
                    className="flex items-center gap-3 min-w-0 flex-1 text-left"
                  >
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${cls}`}>
                      <Folder className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-slate-900 truncate">{folder.name}</p>
                      <p className="text-xs text-slate-500">{cnt} tệp tài liệu</p>
                    </div>
                  </button>

                  {!folder.isDefault && canDeleteAdmin && (
                    <button
                      type="button"
                      onClick={() => setPendingDeleteFolder(folder)}
                      title="Xóa thư mục"
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeFolder && (
        <button
          type="button"
          onClick={() => setCurrentFolderId(null)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 hover:underline px-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Quay lại tất cả thư mục</span>
        </button>
      )}

      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">
          {activeFolder ? `Tệp trong "${activeFolder.name}"` : 'Tất cả tài liệu'} ({visibleFiles.length})
        </p>

        {visibleFiles.length === 0 ? (
          <div className="bg-white/95 rounded-2xl p-8 border border-slate-200 text-center space-y-2">
            <span className="text-3xl block" aria-hidden="true">📚</span>
            <p className="font-bold text-sm text-slate-800">Chưa có tài liệu nào trong mục này</p>
            <p className="text-xs text-slate-500">
              {canTransfer
                ? `Nhấn nút "Up tài liệu" (≤ 700 KB) hoặc "${vt.shareDocBtn}" để đưa tài liệu vào kho.`
                : 'Tài liệu được đội ngũ giảng viên và quản trị viên chia sẻ sẽ xuất hiện tại đây.'}
            </p>
          </div>
        ) : (
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3' : 'space-y-2.5'}>
            {paginatedVaultFiles.map((item) => {
              const catKey = item.category || detectFileCategory(item.name, item.mimeType);
              const meta = FILE_TYPE_META[catKey] || FILE_TYPE_META.other;
              const folderObj = allFolders.find((f) => f.id === (item.folderId || 'folder_general'));
              const canDeleteThis = canDeleteAdmin || item.uploaderId === currentUser.id;

              return (
                <div
                  key={item.id}
                  className={`bg-white/95 rounded-2xl p-3.5 border border-slate-200 shadow-xs flex ${
                    viewMode === 'grid' ? 'flex-col justify-between gap-3' : 'flex-col sm:flex-row sm:items-center justify-between gap-3'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    {item.thumbnailUrl ? (
                      <img
                        src={item.thumbnailUrl}
                        alt={item.name}
                        className="w-11 h-11 rounded-xl object-cover border border-slate-200 shadow-2xs shrink-0"
                      />
                    ) : (
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 font-extrabold text-[11px] ${meta.badge}`}>
                        {meta.label}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p data-no-auto-translate="true" className="font-bold text-sm text-slate-900 break-words leading-snug">
                        {item.name}
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 mt-1 text-xs text-slate-500">
                        <span>{formatFileSize(item.sizeBytes)}</span>
                        <span>•</span>
                        <span>Bởi {item.uploaderName}</span>
                        {folderObj && !activeFolder && (
                          <>
                            <span>•</span>
                            <span className="text-indigo-700 font-semibold">{folderObj.name}</span>
                          </>
                        )}
                      </div>
                      {item.note && (
                        <p data-no-auto-translate="true" className="text-xs text-slate-600 mt-1 whitespace-pre-line break-words line-clamp-4">{item.note}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 self-end sm:self-center shrink-0">
                    {canShareToWelfare && (
                      <button
                        type="button"
                        onClick={() => setPendingShareDoc(item)}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition ${
                          item.sharedToWelfare
                            ? 'bg-rose-50 text-rose-700 border border-rose-300 hover:bg-rose-100'
                            : 'bg-amber-500 hover:bg-amber-600 text-white shadow-2xs'
                        }`}
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        <span>{item.sharedToWelfare ? 'Huỷ chia sẻ' : 'Chia sẻ'}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleDownloadClick(item)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                        canTransfer
                          ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                          : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      {canTransfer ? (
                        item.externalUrl ? <ExternalLink className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />
                      ) : (
                        <Lock className="w-3.5 h-3.5" />
                      )}
                      <span>{item.externalUrl ? 'Mở' : 'Tải về'}</span>
                    </button>

                    {canEditVaultDocs && onUpdateVaultFile && (
                      <button
                        type="button"
                        onClick={() => setPendingOpenAction({ type: 'edit_doc', doc: item })}
                        title="Chỉnh sửa tài liệu"
                        className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold transition"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Sửa</span>
                      </button>
                    )}

                    {canDeleteThis && (
                      <button
                        type="button"
                        onClick={() => setPendingDeleteDoc(item)}
                        title="Xóa tài liệu"
                        className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Phân trang / Tải thêm tài liệu tối ưu cho mạng di động */}
        {(remainingLocalVaultFiles > 0 || (hasMoreVaultFiles && onLoadMoreVaultFiles)) && (
          <div className="pt-2 flex flex-col items-center gap-1.5">
            <button
              type="button"
              disabled={loadingMoreVaultFiles}
              onClick={() => {
                if (remainingLocalVaultFiles > 0) {
                  setVisibleFileLimit((prev) => prev + VAULT_DISPLAY_STEP);
                } else if (hasMoreVaultFiles && onLoadMoreVaultFiles) {
                  setVisibleFileLimit((prev) => prev + VAULT_DISPLAY_STEP);
                  onLoadMoreVaultFiles();
                }
              }}
              className="w-full sm:w-auto px-5 py-2.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 shadow-xs text-xs font-bold text-slate-800 inline-flex items-center justify-center gap-2 disabled:opacity-60 transition"
            >
              {loadingMoreVaultFiles ? (
                <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
              ) : (
                <ChevronDown className="w-4 h-4 text-indigo-600" />
              )}
              <span>
                {loadingMoreVaultFiles
                  ? 'Đang tải thêm tài liệu...'
                  : remainingLocalVaultFiles > 0
                    ? `Tải thêm tài liệu (+${Math.min(VAULT_DISPLAY_STEP, remainingLocalVaultFiles)} • còn ${remainingLocalVaultFiles} tệp)`
                    : 'Tải thêm tài liệu cũ hơn từ máy chủ'}
              </span>
            </button>
          </div>
        )}
      </div>

      {showPermModal && canApproveRequests && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4"
        >
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[82dvh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-4 py-3.5 bg-blue-900 text-white flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-amber-300" />
                <div>
                  <h4 className="font-bold text-sm">Quản Lý Quyền Truy Cập Đầy Đủ Kho Tài Liệu</h4>
                  <p className="text-[11px] text-slate-300">
                    Duyệt yêu cầu hoặc cấp quyền tải lên & tải về cho Giáo viên thiện nguyện
                  </p>
                </div>
              </div>
              <button onClick={() => setShowPermModal(false)} className="p-1 text-slate-300 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 bg-slate-50 border-b border-slate-200">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={permQuery}
                  onChange={(e) => setPermQuery(e.target.value)}
                  placeholder="Tìm Giáo viên thiện nguyện theo tên hoặc ID..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5">
              {eligibleUsersForGrant.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-500">
                  Không có tài khoản Giáo viên thiện nguyện nào phù hợp.
                </div>
              ) : (
                eligibleUsersForGrant.map((u) => {
                  const granted = Boolean(u.docVaultApproved);
                  const pending = !granted && u.vaultAccessRequest?.status === 'pending';
                  return (
                    <div
                      key={u.id}
                      className={`p-3 rounded-xl border flex items-center justify-between gap-2.5 ${
                        pending ? 'bg-amber-50/70 border-amber-300' : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <p className="font-bold text-sm text-slate-900 truncate">{u.name}</p>
                          {pending && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500 text-white">
                              Đang gửi yêu cầu
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500">
                          @{u.username} • {MEMBER_TYPE_LABELS[u.memberType] || 'Giáo viên thiện nguyện'}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setPendingVaultPermConfirm({
                            user: u,
                            action: granted ? 'revoke' : 'grant'
                          })
                        }
                        className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                          granted
                            ? 'bg-rose-100 text-rose-800 hover:bg-rose-200 border border-rose-200'
                            : 'bg-indigo-600 text-white hover:bg-indigo-700'
                        }`}
                      >
                        {granted ? (
                          <span>⛔️ Huỷ cấp quyền</span>
                        ) : (
                          <>
                            <Upload className="w-3.5 h-3.5" />
                            <span>Duyệt quyền</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
      {/* Hộp thoại xác nhận lại trước khi Lưu tài liệu vào Kho tài liệu */}
      {pendingSaveLinkDoc && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[94] bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-emerald-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <Link2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    Xác nhận lưu vào Kho tài liệu
                  </h4>
                  <p className="text-xs text-slate-500">
                    Vui lòng kiểm tra lại thông tin tài liệu trước khi lưu
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingSaveLinkDoc(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
              <div className="flex items-center gap-2.5">
                {pendingSaveLinkDoc.thumbnailUrl && (
                  <img
                    src={pendingSaveLinkDoc.thumbnailUrl}
                    alt={pendingSaveLinkDoc.name}
                    className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                  />
                )}
                <p className="font-bold text-slate-900 text-sm break-words">{pendingSaveLinkDoc.name}</p>
              </div>
              <p className="text-slate-600">
                Thư mục:{' '}
                <strong>
                  {allFolders.find((f) => f.id === pendingSaveLinkDoc.folderId)?.name || 'Tài liệu chung'}
                </strong>
              </p>
              <p className="text-indigo-700 break-all">{pendingSaveLinkDoc.externalUrl}</p>
              {pendingSaveLinkDoc.note && (
                <div className="pt-1.5 border-t border-slate-200">
                  <p className="text-[11px] font-bold text-slate-500 mb-0.5">Mô tả:</p>
                  <p className="text-slate-700 whitespace-pre-line break-words max-h-32 overflow-y-auto">
                    {pendingSaveLinkDoc.note}
                  </p>
                </div>
              )}
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                disabled={uploading}
                onClick={() => setPendingSaveLinkDoc(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                Hủy
              </button>
              <button
                type="button"
                disabled={uploading}
                onClick={handleConfirmSaveExternalLink}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition"
              >
                {uploading && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>Xác nhận lưu</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Chỉnh sửa tài liệu đã chia sẻ */}
      {editingDoc && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[93] bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <form
            onSubmit={handleSubmitEditDocForm}
            className="bg-white rounded-2xl max-w-lg w-full max-h-[90dvh] overflow-y-auto p-5 shadow-2xl border border-amber-200 space-y-3.5"
          >
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                  <Edit3 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                    Chỉnh sửa tài liệu chia sẻ
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    Cập nhật tên, thư mục, liên kết và mô tả tài liệu
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditingDoc(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Tên tài liệu *
                </label>
                <input
                  type="text"
                  required
                  maxLength={180}
                  value={editDocForm.name}
                  onChange={(e) => setEditDocForm((prev) => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Thư mục lưu trữ
                </label>
                <select
                  value={editDocForm.folderId}
                  onChange={(e) => setEditDocForm((prev) => ({ ...prev, folderId: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm font-semibold text-slate-800"
                >
                  {allFolders.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name}
                    </option>
                  ))}
                </select>
              </div>

              {editingDoc.externalUrl && (
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Đường dẫn chia sẻ *
                  </label>
                  <input
                    type="url"
                    required
                    value={editDocForm.externalUrl}
                    onChange={(e) => setEditDocForm((prev) => ({ ...prev, externalUrl: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              )}

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Ảnh đại diện cho Tệp
                </label>
                <div className="flex flex-wrap items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  {editDocForm.thumbnailUrl ? (
                    <img
                      src={editDocForm.thumbnailUrl}
                      alt="Ảnh đại diện tệp"
                      className="w-12 h-12 rounded-xl object-cover border border-slate-300 shrink-0"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-slate-400 flex items-center justify-center shrink-0">
                      <ImageIcon className="w-5 h-5" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold text-slate-700">
                      {editDocForm.thumbnailUrl ? 'Đã gắn ảnh đại diện cho tệp' : 'Chưa có ảnh đại diện'}
                    </p>
                    <p className="text-[10px] text-slate-500">
                      Tự động nén gọn để tải nhanh trên điện thoại
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <label className="cursor-pointer inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-[11px] font-bold transition">
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>{editDocForm.thumbnailUrl ? 'Đổi ảnh' : 'Chọn ảnh'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePickEditThumbnail}
                        className="hidden"
                      />
                    </label>
                    {editDocForm.thumbnailUrl && (
                      <button
                        type="button"
                        onClick={() => setEditDocForm((prev) => ({ ...prev, thumbnailUrl: '' }))}
                        className="px-2.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold transition"
                      >
                        Xoá ảnh
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Mô tả chi tiết tài liệu
                </label>
                <textarea
                  rows={4}
                  value={editDocForm.note}
                  onChange={(e) => setEditDocForm((prev) => ({ ...prev, note: e.target.value }))}
                  placeholder="Nhập mô tả chi tiết cho tài liệu..."
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm leading-relaxed resize-y min-h-[112px] focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            <div className="flex gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setEditingDoc(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition"
              >
                <Check className="w-4 h-4" />
                <span>Lưu chỉnh sửa</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Hộp thoại xác nhận lại trước khi hoàn thành chỉnh sửa tài liệu */}
      {pendingConfirmEditDoc && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[98] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-amber-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                  <Edit3 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    Xác nhận hoàn thành chỉnh sửa
                  </h4>
                  <p className="text-xs text-slate-500">
                    Bạn có chắc chắn muốn áp dụng các thay đổi cho tài liệu này không?
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingConfirmEditDoc(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
              <div className="flex items-center gap-2.5">
                {pendingConfirmEditDoc.thumbnailUrl && (
                  <img
                    src={pendingConfirmEditDoc.thumbnailUrl}
                    alt={pendingConfirmEditDoc.name}
                    className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                  />
                )}
                <p className="font-bold text-slate-900 text-sm break-words">{pendingConfirmEditDoc.name}</p>
              </div>
              <p className="text-slate-600">
                Thư mục:{' '}
                <strong>
                  {allFolders.find((f) => f.id === pendingConfirmEditDoc.folderId)?.name || 'Tài liệu chung'}
                </strong>
              </p>
              {pendingConfirmEditDoc.externalUrl && (
                <p className="text-indigo-700 break-all">{pendingConfirmEditDoc.externalUrl}</p>
              )}
              {pendingConfirmEditDoc.note && (
                <div className="pt-1.5 border-t border-slate-200">
                  <p className="text-[11px] font-bold text-slate-500 mb-0.5">Mô tả mới:</p>
                  <p className="text-slate-700 whitespace-pre-line break-words max-h-32 overflow-y-auto">
                    {pendingConfirmEditDoc.note}
                  </p>
                </div>
              )}
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                disabled={uploading}
                onClick={() => setPendingConfirmEditDoc(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                Hủy
              </button>
              <button
                type="button"
                disabled={uploading}
                onClick={handleConfirmApplyEditDoc}
                className="flex-1 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-60 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition"
              >
                {uploading && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>Xác nhận chỉnh sửa</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hộp thoại xác nhận Chia sẻ hoặc Huỷ chia sẻ tài liệu với tab Phúc lợi (Chỉ Phó Super Admin & Super Admin) */}
      {pendingShareDoc && canShareToWelfare && (() => {
        const isUnsharing = Boolean(pendingShareDoc.sharedToWelfare);
        return (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[92] bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div className={`bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border space-y-4 ${
              isUnsharing ? 'border-rose-200' : 'border-emerald-200'
            }`}>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    isUnsharing ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    <Share2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                      {isUnsharing
                        ? 'Xác nhận huỷ chia sẻ tài liệu'
                        : 'Xác nhận chia sẻ tài liệu vào Phúc lợi'}
                    </h4>
                    <p className="text-xs text-slate-500">
                      {isUnsharing
                        ? 'Tài liệu sẽ được gỡ khỏi thư mục 📒 Tài liệu học tập của tab Phúc lợi (vẫn giữ nguyên trong Kho tài liệu)'
                        : 'Tài liệu sẽ hiển thị trong thư mục 📒 Tài liệu học tập để tất cả thành viên cùng xem'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPendingShareDoc(null)}
                  className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-xs sm:text-sm">
                <p className="font-bold text-slate-900 break-words">{pendingShareDoc.name}</p>
                {pendingShareDoc.note && (
                  <p className="text-xs text-slate-600 whitespace-pre-line">{pendingShareDoc.note}</p>
                )}
              </div>

              <div className="flex gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setPendingShareDoc(null)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    const targetDoc = pendingShareDoc;
                    setPendingShareDoc(null);
                    if (onShareVaultFileToWelfare) {
                      await onShareVaultFileToWelfare(targetDoc.id);
                    }
                  }}
                  className={`flex-1 py-2.5 rounded-xl text-white text-xs sm:text-sm font-bold transition ${
                    isUnsharing
                      ? 'bg-rose-600 hover:bg-rose-700'
                      : 'bg-emerald-600 hover:bg-emerald-700'
                  }`}
                >
                  {isUnsharing ? 'Xác nhận huỷ chia sẻ' : 'Xác nhận chia sẻ'}
                </button>
              </div>
            </div>
          </div>
        );
      })()}
      {/* Hộp thoại xác nhận khi Admin nhấn "Duyệt quyền" hoặc "⛔️ Huỷ cấp quyền" trong mục Duyệt quyền truy cập */}
      {pendingVaultPermConfirm && canApproveRequests && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[95] bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    pendingVaultPermConfirm.action === 'revoke'
                      ? 'bg-rose-100 text-rose-700'
                      : 'bg-indigo-100 text-indigo-700'
                  }`}
                >
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    {pendingVaultPermConfirm.action === 'revoke'
                      ? 'Xác nhận huỷ cấp quyền Kho tài liệu'
                      : 'Xác nhận duyệt quyền truy cập Kho tài liệu'}
                  </h4>
                  <p className="text-xs text-slate-500">
                    Vui lòng xác nhận trước khi áp dụng thay đổi quyền hạn
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingVaultPermConfirm(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs sm:text-sm">
              <p className="text-slate-700">
                Tài khoản: <strong className="text-slate-900">{pendingVaultPermConfirm.user.name}</strong>{' '}
                <span className="text-slate-500">(@{pendingVaultPermConfirm.user.username})</span>
              </p>
              <p className="text-slate-700 leading-relaxed">
                {pendingVaultPermConfirm.action === 'revoke'
                  ? 'Bạn có chắc chắn muốn huỷ cấp quyền truy cập đầy đủ Kho tài liệu của tài khoản này không?'
                  : 'Bạn có chắc chắn muốn duyệt quyền truy cập đầy đủ Kho tài liệu cho tài khoản này không?'}
              </p>
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingVaultPermConfirm(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={async () => {
                  const { user: targetUser, action } = pendingVaultPermConfirm;
                  setPendingVaultPermConfirm(null);
                  if (action === 'approve_request') {
                    if (onRespondVaultRequest) {
                      await onRespondVaultRequest(targetUser.id, true);
                    }
                  } else if (action === 'grant') {
                    if (targetUser.vaultAccessRequest?.status === 'pending' && onRespondVaultRequest) {
                      await onRespondVaultRequest(targetUser.id, true);
                    } else if (onToggleVaultPermission && !targetUser.docVaultApproved) {
                      onToggleVaultPermission(targetUser.id);
                    }
                  } else if (action === 'revoke') {
                    if (onToggleVaultPermission && targetUser.docVaultApproved) {
                      onToggleVaultPermission(targetUser.id);
                    }
                  }
                }}
                className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                  pendingVaultPermConfirm.action === 'revoke'
                    ? 'bg-rose-600 hover:bg-rose-700 text-white'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                }`}
              >
                {pendingVaultPermConfirm.action === 'revoke'
                  ? 'Xác nhận huỷ cấp quyền'
                  : 'Xác nhận duyệt quyền'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hộp thoại xác nhận chung cho: Chia sẻ tài liệu, Thư mục mới, Chỉnh sửa, Mở tài liệu */}
      {pendingOpenAction && (() => {
        const metaMap = {
          share_form: {
            title: 'Xác nhận mở mục Chia sẻ tài liệu',
            desc: 'Bạn có muốn mở biểu mẫu chia sẻ đường dẫn tài liệu mới vào Kho tài liệu không?',
            confirmLabel: 'Tiếp tục',
            btnCls: 'bg-emerald-600 hover:bg-emerald-700 text-white'
          },
          new_folder: {
            title: 'Xác nhận tạo Thư mục mới',
            desc: 'Bạn có muốn mở khung tạo thư mục mới để sắp xếp tài liệu trong Kho tài liệu không?',
            confirmLabel: 'Tiếp tục',
            btnCls: 'bg-blue-900 hover:bg-blue-800 text-white'
          },
          edit_doc: {
            title: 'Xác nhận chỉnh sửa tài liệu',
            desc: `Bạn có muốn mở giao diện chỉnh sửa tài liệu “${pendingOpenAction.doc?.name || ''}” không?`,
            confirmLabel: 'Mở chỉnh sửa',
            btnCls: 'bg-amber-600 hover:bg-amber-700 text-white'
          },
          open_doc: {
            title: pendingOpenAction.doc?.externalUrl ? 'Xác nhận mở tài liệu' : 'Xác nhận tải về tài liệu',
            desc: pendingOpenAction.doc?.externalUrl
              ? `Bạn có muốn mở đường dẫn tài liệu “${pendingOpenAction.doc?.name || ''}” ngay bây giờ không?`
              : `Bạn có muốn tải về tệp “${pendingOpenAction.doc?.name || ''}” về thiết bị không?`,
            confirmLabel: pendingOpenAction.doc?.externalUrl ? 'Xác nhận mở' : 'Xác nhận tải về',
            btnCls: 'bg-indigo-600 hover:bg-indigo-700 text-white'
          }
        };
        const cfg = metaMap[pendingOpenAction.type] || metaMap.open_doc;
        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={cfg.title}
            className="fixed inset-0 z-[96] bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-slate-200 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                  {cfg.title}
                </h4>
                <button
                  type="button"
                  onClick={() => setPendingOpenAction(null)}
                  className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed break-words">
                {cfg.desc}
              </p>
              <div className="flex gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setPendingOpenAction(null)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={handleProceedPendingOpenAction}
                  className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition ${cfg.btnCls}`}
                >
                  {cfg.confirmLabel}
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Hộp thoại xác nhận trước khi bấm "Tạo" thư mục mới */}
      {pendingCreateFolder && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Xác nhận tạo thư mục"
          className="fixed inset-0 z-[97] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-blue-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-900 flex items-center justify-center shrink-0">
                  <FolderPlus className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                    Xác nhận tạo thư mục mới
                  </h4>
                  <p className="text-xs text-slate-500">
                    Kiểm tra lại tên thư mục trước khi tạo
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingCreateFolder(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700">
              Bạn có chắc chắn muốn tạo thư mục <strong className="text-slate-900">“{pendingCreateFolder.name}”</strong> trong Kho tài liệu không?
            </div>
            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingCreateFolder(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={handleConfirmCreateFolder}
                className="flex-1 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs sm:text-sm font-extrabold transition"
              >
                Xác nhận tạo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hộp thoại xác nhận xoá tài liệu */}
      {pendingDeleteDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Xác nhận xoá tài liệu"
          className="fixed inset-0 z-[97] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-rose-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                  <Trash2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                    Xác nhận xoá tài liệu
                  </h4>
                  <p className="text-xs text-slate-500">
                    Tài liệu sẽ bị xoá hoàn toàn khỏi Kho tài liệu
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingDeleteDoc(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-3.5 rounded-xl bg-rose-50/70 border border-rose-200 space-y-1 text-xs sm:text-sm text-slate-700">
              <p className="font-bold text-slate-900 break-words">{pendingDeleteDoc.name}</p>
              <p className="text-xs text-rose-800">
                Bạn có chắc chắn muốn xoá tài liệu này không? Thao tác này không thể khôi phục.
              </p>
            </div>
            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingDeleteDoc(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={() => {
                  const delId = pendingDeleteDoc.id;
                  setPendingDeleteDoc(null);
                  onDeleteVaultFile(delId);
                }}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-extrabold transition"
              >
                Xác nhận xoá
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hộp thoại xác nhận xoá thư mục */}
      {pendingDeleteFolder && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Xác nhận xoá thư mục"
          className="fixed inset-0 z-[97] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-rose-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                  <Trash2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                    Xác nhận xoá thư mục
                  </h4>
                  <p className="text-xs text-slate-500">
                    Vui lòng xác nhận trước khi xoá thư mục
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingDeleteFolder(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-3.5 rounded-xl bg-rose-50/70 border border-rose-200 text-xs sm:text-sm text-slate-700">
              Bạn có chắc chắn muốn xoá thư mục <strong className="text-slate-900">“{pendingDeleteFolder.name}”</strong> không?
            </div>
            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingDeleteFolder(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={() => {
                  const fid = pendingDeleteFolder.id;
                  setPendingDeleteFolder(null);
                  onDeleteVaultFolder(fid);
                }}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-extrabold transition"
              >
                Xác nhận xoá
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
