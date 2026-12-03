import React, { useState, useMemo, useRef } from 'react';
import {
  Folder, FolderPlus, Upload, Download, FileText, Trash2,
  Lock, Shield, Search, Link2, ExternalLink, X, Check,
  ChevronRight, ArrowLeft, LayoutGrid, List, Loader2
} from 'lucide-react';
import {
  MEMBER_TYPE_LABELS,
  canUserAccessDocumentVault,
  canUserTransferVaultFiles,
  isAnyAdminRole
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

export function DocumentVaultSection({
  currentUser,
  users,
  vaultFolders,
  vaultFiles,
  onCreateVaultFolder,
  onDeleteVaultFolder,
  onUploadVaultFile,
  onDeleteVaultFile,
  onToggleVaultPermission,
  showToast
}) {
  const canAccess = canUserAccessDocumentVault(currentUser);
  const canTransfer = canUserTransferVaultFiles(currentUser);
  const canGrantPermissions = isAnyAdminRole(currentUser.systemRole);

  const [currentFolderId, setCurrentFolderId] = useState(null); // null = root (all folders + root files)
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'grid'

  // Forms / modals
  const [showNewFolder, setShowNewFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [newFolderColor, setNewFolderColor] = useState('indigo');

  const [showLinkModal, setShowLinkModal] = useState(false);
  const [linkTitle, setLinkTitle] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [linkNote, setLinkNote] = useState('');

  const [showPermModal, setShowPermModal] = useState(false);
  const [permQuery, setPermQuery] = useState('');

  const [uploading, setUploading] = useState(false);
  const [confirmDeleteFileId, setConfirmDeleteFileId] = useState(null);
  const fileInputRef = useRef(null);

  if (!canAccess) {
    return null;
  }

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
        // Khi có từ khóa tìm kiếm thì tìm xuyên suốt mọi thư mục giống Google Drive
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

  // Danh sách Giáo viên thiện nguyện để Admin / Phó Super Admin / Super Admin cấp quyền tải lên & tải xuống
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

  const handleFilePick = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length === 0) return;

    if (!canTransfer) {
      if (showToast) {
        showToast('Bạn chưa được cấp quyền tải tài liệu lên Kho tài liệu. Vui lòng liên hệ Admin.');
      }
      return;
    }

    setUploading(true);
    try {
      for (const file of files) {
        if (file.size > MAX_VAULT_FILE_BYTES) {
          if (showToast) {
            showToast(
              `Tệp "${file.name}" (${formatFileSize(file.size)}) vượt quá 700 KB để lưu trực tiếp. Hãy dùng nút "Gắn link Drive" cho tệp dung lượng lớn!`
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

  const handleAddExternalLink = async (e) => {
    e.preventDefault();
    if (!canTransfer || !linkTitle.trim() || !linkUrl.trim()) return;
    setUploading(true);
    try {
      const docItem = {
        id: 'vdoc_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        folderId: currentFolderId || 'folder_general',
        name: linkTitle.trim(),
        mimeType: 'text/uri-list',
        category: detectFileCategory(linkTitle.trim(), ''),
        sizeBytes: 0,
        dataUrl: '',
        externalUrl: linkUrl.trim(),
        note: linkNote.trim(),
        uploaderId: currentUser.id,
        uploaderName: currentUser.name,
        createdAt: new Date().toISOString(),
        ts: Date.now()
      };
      await onUploadVaultFile(docItem);
      setLinkTitle('');
      setLinkUrl('');
      setLinkNote('');
      setShowLinkModal(false);
    } finally {
      setUploading(false);
    }
  };

  const handleCreateFolderSubmit = async (e) => {
    e.preventDefault();
    if (!canTransfer || !newFolderName.trim()) return;
    await onCreateVaultFolder({
      id: 'vdir_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
      name: newFolderName.trim(),
      color: newFolderColor,
      isDefault: false,
      createdBy: currentUser.name,
      createdAt: new Date().toISOString()
    });
    setNewFolderName('');
    setShowNewFolder(false);
  };

  const handleDownloadClick = (docItem) => {
    if (!canTransfer) {
      if (showToast) {
        showToast('Chỉ tài khoản được Super Admin, Phó Super Admin hoặc Admin cấp quyền mới được tải tài liệu về.');
      }
      return;
    }
    const ok = triggerVaultFileDownload(docItem);
    if (!ok && showToast) {
      showToast('Không thể tải xuống tệp này trên thiết bị hiện tại.');
    }
  };

  const countFilesInFolder = (fid) =>
    (vaultFiles || []).filter((f) => (f.folderId || 'folder_general') === fid).length;

  return (
    <div className="space-y-4">
      {/* Thanh tiêu đề kiểu Google Drive */}
      <div className="bg-white/95 rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                <Folder className="w-5 h-5 text-indigo-600" />
                <span>Kho tài liệu</span>
              </h3>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                {(vaultFiles || []).length} tệp
              </span>
              {!canTransfer && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                  <Lock className="w-3 h-3" />
                  <span>Chỉ xem (Chờ cấp quyền tải lên / tải về)</span>
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Lưu trữ, sắp xếp theo thư mục, tải lên và tải tài liệu giảng dạy chung của Nhất Tâm.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {canGrantPermissions && (
              <button
                type="button"
                onClick={() => setShowPermModal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition"
              >
                <Shield className="w-3.5 h-3.5 text-amber-300" />
                <span>Cấp quyền tải lên / về</span>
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
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold transition shadow-xs"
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
                  onClick={() => setShowLinkModal((v) => !v)}
                  className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold transition"
                  title="Dùng cho tệp lớn hơn 700 KB (link Google Drive / OneDrive)"
                >
                  <Link2 className="w-3.5 h-3.5" />
                  <span>Gắn link lớn</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowNewFolder((v) => !v)}
                  className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
                >
                  <FolderPlus className="w-3.5 h-3.5" />
                  <span>Thư mục mới</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Form tạo thư mục mới */}
        {canTransfer && showNewFolder && (
          <form onSubmit={handleCreateFolderSubmit} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              required
              maxLength={80}
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              placeholder="Tên thư mục mới (VD: Đề thi N3 năm 2026)..."
              className="flex-1 px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
            />
            <select
              value={newFolderColor}
              onChange={(e) => setNewFolderColor(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
            >
              <option value="indigo">Xanh dương</option>
              <option value="emerald">Xanh lá</option>
              <option value="rose">Đỏ hồng</option>
              <option value="amber">Vàng cam</option>
              <option value="sky">Xanh da trời</option>
            </select>
            <div className="flex gap-1.5">
              <button type="submit" className="px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold">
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

        {/* Form gắn liên kết tệp dung lượng lớn (Google Drive / PDF lớn) */}
        {canTransfer && showLinkModal && (
          <form onSubmit={handleAddExternalLink} className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              type="text"
              required
              value={linkTitle}
              onChange={(e) => setLinkTitle(e.target.value)}
              placeholder="Tên tài liệu (VD: Giáo trình Minna I Full PDF) *"
              className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
            />
            <input
              type="url"
              required
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              placeholder="Đường dẫn tải (https://drive.google.com/...) *"
              className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
            />
            <input
              type="text"
              value={linkNote}
              onChange={(e) => setLinkNote(e.target.value)}
              placeholder="Ghi chú ngắn (tùy chọn)"
              className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
            />
            <div className="sm:col-span-2 flex justify-end gap-1.5">
              <button
                type="button"
                onClick={() => setShowLinkModal(false)}
                className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-600 text-xs font-semibold"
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

        {/* Thanh tìm kiếm + Lọc định dạng + Chuyển chế độ Danh sách / Lưới */}
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm tên tài liệu, ghi chú hoặc người tải lên..."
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

        {/* Breadcrumb giống Google Drive */}
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600 pt-1">
          <button
            type="button"
            onClick={() => setCurrentFolderId(null)}
            className={`hover:text-indigo-700 ${!activeFolder ? 'text-indigo-700' : ''}`}
          >
            Kho tài liệu của Nhất Tâm
          </button>
          {activeFolder && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-900 truncate">{activeFolder.name}</span>
            </>
          )}
        </div>
      </div>

      {/* DANH SÁCH THƯ MỤC (Khi đang ở gốc & chưa gõ tìm kiếm) */}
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
                      <p className="text-[11px] text-slate-500">{cnt} tệp tài liệu</p>
                    </div>
                  </button>

                  {!folder.isDefault && canGrantPermissions && (
                    <button
                      type="button"
                      onClick={() => onDeleteVaultFolder(folder.id)}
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

      {/* Nút quay lại thư mục gốc */}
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

      {/* DANH SÁCH TỆP TÀI LIỆU */}
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">
          {activeFolder ? `Tệp trong "${activeFolder.name}"` : 'Tất cả tài liệu'} ({visibleFiles.length})
        </p>

        {visibleFiles.length === 0 ? (
          <div className="bg-white/95 rounded-2xl p-8 border border-slate-200 text-center space-y-2">
            <FileText className="w-8 h-8 text-slate-300 mx-auto" />
            <p className="font-bold text-sm text-slate-700">Chưa có tài liệu nào trong mục này</p>
            <p className="text-xs text-slate-500">
              {canTransfer
                ? 'Nhấn nút "Up tài liệu" (≤ 700 KB) hoặc "Gắn link lớn" để chia sẻ tài liệu vào kho.'
                : 'Tài liệu được đội ngũ giảng viên và quản trị viên tải lên sẽ xuất hiện tại đây.'}
            </p>
          </div>
        ) : (
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3' : 'space-y-2'}>
            {visibleFiles.map((item) => {
              const catKey = item.category || detectFileCategory(item.name, item.mimeType);
              const meta = FILE_TYPE_META[catKey] || FILE_TYPE_META.other;
              const folderObj = allFolders.find((f) => f.id === (item.folderId || 'folder_general'));
              const canDeleteThis = canGrantPermissions || item.uploaderId === currentUser.id;

              return (
                <div
                  key={item.id}
                  className={`bg-white/95 rounded-2xl p-3.5 border border-slate-200 shadow-xs flex ${
                    viewMode === 'grid' ? 'flex-col justify-between gap-3' : 'flex-col sm:flex-row sm:items-center justify-between gap-3'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-extrabold text-[10px] ${meta.badge}`}>
                      {meta.label}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-xs sm:text-sm text-slate-900 break-words leading-snug">
                        {item.name}
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 mt-1 text-[11px] text-slate-500">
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
                        <p className="text-[11px] text-slate-600 mt-1 line-clamp-2">{item.note}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0">
                    <button
                      type="button"
                      onClick={() => handleDownloadClick(item)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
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
                      <span>{item.externalUrl ? 'Mở / Tải về' : 'Tải về'}</span>
                    </button>

                    {canDeleteThis && (
                      confirmDeleteFileId === item.id ? (
                        <div className="inline-flex items-center gap-1 bg-rose-50 border border-rose-200 rounded-lg px-2 py-1 text-[11px]">
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteVaultFile(item.id);
                              setConfirmDeleteFileId(null);
                            }}
                            className="font-bold text-rose-700"
                          >
                            Xóa
                          </button>
                          <span className="text-slate-300">|</span>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteFileId(null)}
                            className="text-slate-500"
                          >
                            Hủy
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteFileId(item.id)}
                          title="Xóa tài liệu"
                          className="p-1.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* MODAL CẤP QUYỀN TẢI LÊN / TẢI XUỐNG KHO TÀI LIỆU (Dành cho Super Admin, Phó Super Admin & Admin) */}
      {showPermModal && canGrantPermissions && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4"
        >
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[82dvh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-4 py-3.5 bg-slate-900 text-white flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-amber-300" />
                <div>
                  <h4 className="font-bold text-sm">Cấp Quyền Kho Tài Liệu</h4>
                  <p className="text-[11px] text-slate-300">
                    Cho phép Giáo viên thiện nguyện tải tài liệu lên và tải tài liệu về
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
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-slate-200 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-3.5 space-y-2">
              {eligibleUsersForGrant.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-500">
                  Không có tài khoản Giáo viên thiện nguyện nào phù hợp.
                  <br />
                  <span className="text-[11px] text-slate-400">
                    (Super Admin, Phó Super Admin và Admin mặc định đã có toàn quyền Kho tài liệu; Học viên và Thành viên không truy cập mục này.)
                  </span>
                </div>
              ) : (
                eligibleUsersForGrant.map((u) => {
                  const granted = Boolean(u.docVaultApproved);
                  return (
                    <div
                      key={u.id}
                      className="p-3 rounded-xl border border-slate-200 bg-white flex items-center justify-between gap-2.5"
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-xs sm:text-sm text-slate-900 truncate">{u.name}</p>
                        <p className="text-[11px] text-slate-500">
                          @{u.username} • {MEMBER_TYPE_LABELS[u.memberType] || 'Giáo viên thiện nguyện'}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleVaultPermission(u.id)}
                        className={`shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                          granted
                            ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                            : 'bg-indigo-600 text-white hover:bg-indigo-700'
                        }`}
                      >
                        {granted ? <Check className="w-3.5 h-3.5" /> : <Upload className="w-3.5 h-3.5" />}
                        <span>{granted ? 'Đã cấp quyền' : 'Cấp quyền tải lên/về'}</span>
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
