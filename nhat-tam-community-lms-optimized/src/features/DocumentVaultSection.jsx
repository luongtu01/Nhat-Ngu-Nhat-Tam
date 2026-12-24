import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Folder, FolderPlus, Upload, Download, Trash2, Share2,
  Lock, Shield, Search, Link2, ExternalLink, X, Check,
  ChevronRight, ArrowLeft, LayoutGrid, List, Loader2, Clock,
  Edit3, Image as ImageIcon, ShieldAlert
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
  MAX_TEACHER_SUBFOLDER_SLOTS,
  MAX_VAULT_FILE_BYTES,
  approveSubfolderAccessInFirestore,
  compressVaultCoverImage,
  detectFileCategory,
  formatFileSize,
  getUserSubfolderPermissions,
  readFileAsDataUrl,
  requestSubfolderAccessInFirestore,
  revokeSubfolderAccessInFirestore,
  saveVaultFileToFirestore,
  subscribeFolderPermissionsFromFirestore,
  triggerVaultFileDownload
} from '../lib/documentVaultService';
import {
  ReorderConfirmModals,
  ReorderItemButtons,
  ReorderToolbar,
  useReorderController
} from '../components/ReorderControls';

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
  t,
  currentUser,
  users = [],
  vaultFolders = [],
  vaultFiles = [],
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
  onUnshareVaultFileToWelfare,
  showToast
}) {
  const effectiveRole = getEffectiveSystemRole(currentUser);
  const canAccess = canUserAccessDocumentVault(currentUser);
  const canTransfer = canUserTransferVaultFiles(currentUser);
  const isAdminOrUp = isAnyAdminRole(currentUser?.systemRole);
  const isSuperOrDeputyViewer = isSuperOrDeputy(effectiveRole);
  const canApproveRequests =
    currentUser?.systemRole === SYSTEM_ROLES.ADMIN || isSuperOrDeputyViewer;
  const canDeleteAdmin = isAdminOrUp;
  const canShareOrUnshareWelfare = isSuperOrDeputyViewer;
  const isVolunteerTeacher =
    !isAdminOrUp && currentUser?.memberType === 'teacher';

  const [currentFolderId, setCurrentFolderId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [viewMode, setViewMode] = useState('list');

  const [showNewFolder, setShowNewFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [newFolderColor, setNewFolderColor] = useState('indigo');

  const [showLinkModal, setShowLinkModal] = useState(false);
  const [linkTitle, setLinkTitle] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [linkNote, setLinkNote] = useState('');
  const [linkCoverUrl, setLinkCoverUrl] = useState('');
  const [pendingConfirmShareLink, setPendingConfirmShareLink] = useState(null);

  const [editingDoc, setEditingDoc] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editUrl, setEditUrl] = useState('');
  const [editNote, setEditNote] = useState('');
  const [editCoverUrl, setEditCoverUrl] = useState('');
  const [pendingConfirmEditDoc, setPendingConfirmEditDoc] = useState(null);

  const [showPermModal, setShowPermModal] = useState(false);
  const [permTab, setPermTab] = useState('vault');
  const [permQuery, setPermQuery] = useState('');

  const [folderPermsMap, setFolderPermsMap] = useState({});
  const [pendingSubfolderReqConfirm, setPendingSubfolderReqConfirm] = useState(null);
  const [swapSlotModalTarget, setSwapSlotModalTarget] = useState(null);
  const [selectedSlotToRemove, setSelectedSlotToRemove] = useState('');
  const [confirmSwapPayload, setConfirmSwapPayload] = useState(null);
  const [pendingSubfolderAdminConfirm, setPendingSubfolderAdminConfirm] = useState(null);

  const [uploading, setUploading] = useState(false);
  const [confirmDeleteFileId, setConfirmDeleteFileId] = useState(null);
  const [pendingShareDoc, setPendingShareDoc] = useState(null);
  const [pendingUnshareDoc, setPendingUnshareDoc] = useState(null);
  const [pendingVaultPermConfirm, setPendingVaultPermConfirm] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => subscribeFolderPermissionsFromFirestore(setFolderPermsMap), []);

  const allFolders = useMemo(() => {
    const byId = new Map();
    DEFAULT_VAULT_FOLDERS.forEach((f) => byId.set(f.id, { ...f, parentId: null }));
    (vaultFolders || []).forEach((f) => {
      if (f?.id) {
        byId.set(f.id, {
          ...f,
          parentId: f.parentId || null
        });
      }
    });
    return Array.from(byId.values());
  }, [vaultFolders]);

  const activeFolder = useMemo(
    () => (currentFolderId ? allFolders.find((f) => f.id === currentFolderId) || null : null),
    [allFolders, currentFolderId]
  );

  const breadcrumbPath = useMemo(() => {
    const chain = [];
    const seen = new Set();
    let cursor = activeFolder;
    while (cursor && !seen.has(cursor.id)) {
      seen.add(cursor.id);
      chain.unshift(cursor);
      cursor = cursor.parentId ? allFolders.find((f) => f.id === cursor.parentId) || null : null;
    }
    return chain;
  }, [activeFolder, allFolders]);

  const isProtectedSubfolder = (folder) => {
    if (!folder) return false;
    return Boolean(folder.parentId) || Boolean(folder.requiresFolderApproval);
  };

  const mySubfolderPerms = useMemo(
    () => getUserSubfolderPermissions(folderPermsMap, currentUser?.id),
    [folderPermsMap, currentUser?.id]
  );

  const myOccupiedSubfolderSlots = useMemo(() => {
    const slots = [];
    const seen = new Set();
    mySubfolderPerms.approvedFolderIds.forEach((fid) => {
      if (seen.has(fid)) return;
      seen.add(fid);
      const fObj = allFolders.find((x) => x.id === fid);
      slots.push({
        folderId: fid,
        folderName: fObj?.name || fid,
        status: 'approved'
      });
    });
    mySubfolderPerms.pendingRequests.forEach((req) => {
      if (!req?.folderId || seen.has(req.folderId)) return;
      seen.add(req.folderId);
      const fObj = allFolders.find((x) => x.id === req.folderId);
      slots.push({
        folderId: req.folderId,
        folderName: fObj?.name || req.folderName || req.folderId,
        status: 'pending'
      });
    });
    return slots;
  }, [mySubfolderPerms, allFolders]);

  const hasAccessToFolder = (folder) => {
    if (!folder) return true;
    if (isAdminOrUp) return true;
    if (!isProtectedSubfolder(folder)) return true;
    if (isVolunteerTeacher) {
      return mySubfolderPerms.approvedFolderIds.includes(folder.id);
    }
    return false;
  };

  const isSubfolderRequestPendingForMe = (folderId) => {
    if (!folderId) return false;
    return mySubfolderPerms.pendingRequests.some((r) => r.folderId === folderId);
  };

  const canInteractInsideActiveFolder = activeFolder
    ? (isAdminOrUp || (isProtectedSubfolder(activeFolder) ? hasAccessToFolder(activeFolder) : canTransfer))
    : canTransfer;

  const rawChildFolders = useMemo(() => {
    return allFolders.filter((f) => (f.parentId || null) === (currentFolderId || null));
  }, [allFolders, currentFolderId]);

  const folderReorderCtrl = useReorderController({
    scopeKey: `vault_folders_${currentFolderId || 'root'}`,
    items: rawChildFolders,
    currentUser,
    t,
    showToast
  });

  const rawVisibleFiles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return (vaultFiles || [])
      .filter((item) => {
        if (currentFolderId) {
          return (item.folderId || 'folder_general') === currentFolderId;
        }
        return true;
      })
      .filter((item) => {
        if (categoryFilter === 'all') return true;
        const cat = item.category || detectFileCategory(item.name, item.mimeType);
        return cat === categoryFilter;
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

  const fileReorderCtrl = useReorderController({
    scopeKey: `vault_files_${currentFolderId || 'all'}`,
    items: rawVisibleFiles,
    currentUser,
    t,
    showToast
  });

  const orderedChildFolders = folderReorderCtrl.orderedItems;
  const visibleFiles = fileReorderCtrl.orderedItems;

  const fileCountByFolder = useMemo(() => {
    const counts = {};
    (vaultFiles || []).forEach((item) => {
      const fid = item.folderId || 'folder_general';
      counts[fid] = (counts[fid] || 0) + 1;
    });
    return counts;
  }, [vaultFiles]);

  const subfolderCountByFolder = useMemo(() => {
    const counts = {};
    allFolders.forEach((f) => {
      if (f.parentId) {
        counts[f.parentId] = (counts[f.parentId] || 0) + 1;
      }
    });
    return counts;
  }, [allFolders]);

  const pendingVaultRequests = useMemo(
    () =>
      (users || []).filter(
        (u) =>
          u.accessStatus !== 'revoked' &&
          !isAnyAdminRole(u.systemRole) &&
          u.memberType === 'teacher' &&
          !u.docVaultApproved &&
          u.vaultAccessRequest?.status === 'pending'
      ),
    [users]
  );

  const pendingSubfolderAdminEntries = useMemo(() => {
    const list = [];
    Object.entries(folderPermsMap || {}).forEach(([uid]) => {
      const matchedUser = (users || []).find((u) => u.id === uid) || null;
      if (matchedUser && matchedUser.accessStatus === 'revoked') return;
      const norm = getUserSubfolderPermissions(folderPermsMap, uid);
      norm.pendingRequests.forEach((req) => {
        const fObj = allFolders.find((f) => f.id === req.folderId);
        const userObj = matchedUser || {
          id: uid,
          name: req.userName || 'Giáo viên thiện nguyện',
          username: req.username || uid,
          memberType: 'teacher'
        };
        list.push({
          key: `${uid}_${req.folderId}`,
          user: userObj,
          folderId: req.folderId,
          folderName: fObj?.name || req.folderName || req.folderId,
          requestedAt: req.requestedAt || 0
        });
      });
    });
    return list.sort((a, b) => b.requestedAt - a.requestedAt);
  }, [folderPermsMap, users, allFolders]);

  const approvedSubfolderAdminEntries = useMemo(() => {
    const list = [];
    Object.entries(folderPermsMap || {}).forEach(([uid]) => {
      const userObj = (users || []).find((u) => u.id === uid);
      if (!userObj || userObj.accessStatus === 'revoked') return;
      const norm = getUserSubfolderPermissions(folderPermsMap, uid);
      norm.approvedFolderIds.forEach((fid) => {
        const fObj = allFolders.find((f) => f.id === fid);
        list.push({
          key: `${uid}_${fid}`,
          user: userObj,
          folderId: fid,
          folderName: fObj?.name || fid
        });
      });
    });
    return list;
  }, [folderPermsMap, users, allFolders]);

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

  if (!canAccess) return null;

  const vt = t?.vault || {
    shareDocBtn: 'Chia sẻ tài liệu',
    requestFullAccessBtn: 'Gửi yêu cầu quyền truy cập đầy đủ',
    requestPendingText: 'Đã gửi yêu cầu (chờ Phó / Super Admin duyệt)',
    approveBtn: 'Duyệt',
    rejectBtn: 'Từ chối'
  };

  const myRequestPending = !canTransfer && currentUser?.vaultAccessRequest?.status === 'pending';

  const handleTriggerRequestSubfolder = (folder) => {
    if (!folder || !isVolunteerTeacher) return;
    if (hasAccessToFolder(folder) || isSubfolderRequestPendingForMe(folder.id)) return;

    if (myOccupiedSubfolderSlots.length >= MAX_TEACHER_SUBFOLDER_SLOTS) {
      setSelectedSlotToRemove(myOccupiedSubfolderSlots[0]?.folderId || '');
      setSwapSlotModalTarget(folder);
      return;
    }

    setPendingSubfolderReqConfirm(folder);
  };

  const handleConfirmDirectSubfolderRequest = async () => {
    if (!pendingSubfolderReqConfirm) return;
    const targetFolder = pendingSubfolderReqConfirm;
    setPendingSubfolderReqConfirm(null);
    await requestSubfolderAccessInFirestore(currentUser.id, targetFolder.id, targetFolder.name, null, { name: currentUser.name, username: currentUser.username });
    if (showToast) {
      showToast(vt.subfolderReqSentToast || `✓ Đã gửi yêu cầu duyệt quyền truy cập thư mục "${targetFolder.name}"!`);
    }
  };

  const handleProceedSwapToConfirm = () => {
    if (!swapSlotModalTarget || !selectedSlotToRemove) return;
    const oldSlot = myOccupiedSubfolderSlots.find((s) => s.folderId === selectedSlotToRemove);
    if (!oldSlot) return;
    setConfirmSwapPayload({
      oldSlot,
      newFolder: swapSlotModalTarget
    });
    setSwapSlotModalTarget(null);
  };

  const handleConfirmSwapExecute = async () => {
    if (!confirmSwapPayload) return;
    const { oldSlot, newFolder } = confirmSwapPayload;
    setConfirmSwapPayload(null);
    await requestSubfolderAccessInFirestore(
      currentUser.id,
      newFolder.id,
      newFolder.name,
      oldSlot.folderId,
      { name: currentUser.name, username: currentUser.username }
    );
    if (showToast) {
      showToast(
        vt.subfolderSwapDoneToast ||
          `✓ Đã xóa quyền thư mục "${oldSlot.folderName}" và gửi yêu cầu duyệt quyền cho "${newFolder.name}"!`
      );
    }
  };

  const handleCreateFolderSubmit = (e) => {
    e.preventDefault();
    if (!canInteractInsideActiveFolder) return;
    const trimmed = newFolderName.trim();
    if (!trimmed) return;
    const isNested = Boolean(currentFolderId);
    const folder = {
      id: 'folder_' + Date.now(),
      name: trimmed,
      color: newFolderColor,
      parentId: currentFolderId || null,
      requiresFolderApproval: isNested,
      isDefault: false,
      createdBy: currentUser.name,
      createdById: currentUser.id,
      createdAt: new Date().toISOString()
    };
    if (onCreateVaultFolder) {
      onCreateVaultFolder(folder);
    }
    setNewFolderName('');
    setShowNewFolder(false);
  };

  const handleFileSelected = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length === 0) return;

    if (!canInteractInsideActiveFolder) {
      if (showToast) showToast(vt.noUploadPermToast || 'Bạn chưa được cấp quyền tải tài liệu lên thư mục này.');
      return;
    }

    setUploading(true);
    try {
      for (const file of files) {
        if (file.size > MAX_VAULT_FILE_BYTES) {
          if (showToast) {
            showToast(
              `Tệp "${file.name}" (${formatFileSize(file.size)}) vượt quá 700 KB. Hãy dùng nút "${vt.shareDocBtn}" cho tệp dung lượng lớn!`
            );
          }
          continue;
        }
        const dataUrl = await readFileAsDataUrl(file);
        const now = Date.now();
        const fileDoc = {
          id: `doc_${now}_${Math.random().toString(36).slice(2, 7)}`,
          name: file.name,
          folderId: currentFolderId || 'folder_general',
          category: detectFileCategory(file.name, file.type),
          mimeType: file.type || 'application/octet-stream',
          sizeBytes: file.size,
          dataUrl,
          externalUrl: '',
          coverUrl: '',
          note: '',
          uploaderId: currentUser.id,
          uploaderName: currentUser.name,
          createdAt: new Date(now).toISOString(),
          ts: now
        };
        if (onUploadVaultFile) {
          await onUploadVaultFile(fileDoc);
        }
      }
    } catch (err) {
      if (showToast) showToast(err?.message || 'Lỗi khi tải tệp lên Kho tài liệu.');
    } finally {
      setUploading(false);
    }
  };

  const handlePickCoverImage = async (e, setter) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const compressed = await compressVaultCoverImage(file, 240);
      setter(compressed);
    } catch (err) {
      if (showToast) showToast(err?.message || 'Không thể chọn ảnh đại diện.');
    }
  };

  const handleSubmitShareLinkForm = (e) => {
    e.preventDefault();
    if (!canInteractInsideActiveFolder) return;
    const title = linkTitle.trim();
    const url = linkUrl.trim();
    if (!title || !url) return;
    const now = Date.now();
    setPendingConfirmShareLink({
      id: `doc_${now}_${Math.random().toString(36).slice(2, 7)}`,
      name: title,
      folderId: currentFolderId || 'folder_general',
      category: detectFileCategory(title, ''),
      mimeType: 'text/uri-list',
      sizeBytes: 0,
      dataUrl: '',
      externalUrl: url.startsWith('http') ? url : `https://${url}`,
      coverUrl: linkCoverUrl || '',
      note: linkNote.trim(),
      uploaderId: currentUser.id,
      uploaderName: currentUser.name,
      createdAt: new Date(now).toISOString(),
      ts: now
    });
  };

  const handleConfirmSaveShareLink = async () => {
    if (!pendingConfirmShareLink) return;
    const docPayload = pendingConfirmShareLink;
    setPendingConfirmShareLink(null);
    if (onUploadVaultFile) {
      await onUploadVaultFile(docPayload);
    } else {
      await saveVaultFileToFirestore(docPayload);
    }
    setLinkTitle('');
    setLinkUrl('');
    setLinkNote('');
    setLinkCoverUrl('');
    setShowLinkModal(false);
  };

  const handleOpenEditDoc = (item) => {
    setEditingDoc(item);
    setEditTitle(item.name || '');
    setEditUrl(item.externalUrl || '');
    setEditNote(item.note || '');
    setEditCoverUrl(item.coverUrl || '');
  };

  const handleSubmitEditDocForm = (e) => {
    e.preventDefault();
    if (!editingDoc || !editTitle.trim()) return;
    setPendingConfirmEditDoc({
      ...editingDoc,
      name: editTitle.trim(),
      externalUrl: editUrl.trim(),
      note: editNote.trim(),
      coverUrl: editCoverUrl || ''
    });
  };

  const handleConfirmApplyEditDoc = async () => {
    if (!pendingConfirmEditDoc) return;
    const updatedDoc = pendingConfirmEditDoc;
    setPendingConfirmEditDoc(null);
    setEditingDoc(null);
    if (onUpdateVaultFile) {
      await onUpdateVaultFile(updatedDoc);
    } else {
      await saveVaultFileToFirestore(updatedDoc);
      if (showToast) showToast(vt.updatedDocToast || '✓ Đã cập nhật thông tin tài liệu!');
    }
  };

  const handleDownloadClick = (docItem) => {
    const parentFolderObj = allFolders.find((f) => f.id === (docItem.folderId || 'folder_general'));
    const allowed = isProtectedSubfolder(parentFolderObj)
      ? hasAccessToFolder(parentFolderObj)
      : canTransfer;
    if (!allowed) {
      if (showToast) showToast(vt.needApprovalToOpenToast || 'Vui lòng xin duyệt quyền truy cập để mở tài liệu này.');
      return;
    }
    const ok = triggerVaultFileDownload(docItem);
    if (!ok && showToast) {
      showToast('Không thể mở hoặc tải xuống tệp này trên thiết bị hiện tại.');
    }
  };

  const handleConfirmUnshareWelfare = async () => {
    if (!pendingUnshareDoc) return;
    const docTarget = pendingUnshareDoc;
    setPendingUnshareDoc(null);
    if (onUnshareVaultFileToWelfare) {
      await onUnshareVaultFileToWelfare(docTarget.id);
    } else {
      await saveVaultFileToFirestore({
        ...docTarget,
        sharedToWelfare: false
      });
      if (showToast) showToast(vt.unsharedWelfareToast || '✓ Đã huỷ chia sẻ tài liệu khỏi mục Tài liệu học tập.');
    }
  };

  const totalPendingApproveBadge = pendingVaultRequests.length + pendingSubfolderAdminEntries.length;
  const activeFolderLockedForMe = Boolean(activeFolder && !hasAccessToFolder(activeFolder));

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-4 sm:p-5 shadow-md space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-bold text-base sm:text-lg flex items-center gap-2">
              <Folder className="w-5 h-5 text-amber-300" />
              <span>{t?.lessons?.vaultTab || 'Kho tài liệu'}</span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white/15">
                {(vaultFiles || []).length} {vt.filesUnit || 'tệp'}
              </span>
            </h2>
            <p className="text-xs text-slate-300 mt-0.5">
              {vt.vaultSubtitle || 'Lưu trữ, tạo thư mục lồng nhau, chia sẻ và quản lý tài liệu giảng dạy chung của Nhất Tâm.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {!canTransfer && !isAdminOrUp && (
              myRequestPending ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/20 border border-amber-300/40 text-amber-200 text-xs font-bold">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{vt.requestPendingText}</span>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={onRequestVaultAccess}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold shadow-xs transition"
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>{vt.requestFullAccessBtn}</span>
                </button>
              )
            )}

            {canApproveRequests && (
              <button
                type="button"
                onClick={() => {
                  setPermTab(pendingSubfolderAdminEntries.length > 0 && pendingVaultRequests.length === 0 ? 'subfolders' : 'vault');
                  setShowPermModal(true);
                }}
                className="relative inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition"
              >
                <Shield className="w-3.5 h-3.5 text-amber-300" />
                <span>{vt.managePermissionsBtn || 'Duyệt quyền truy cập'}</span>
                {totalPendingApproveBadge > 0 && (
                  <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white text-[10px] font-extrabold flex items-center justify-center">
                    {totalPendingApproveBadge}
                  </span>
                )}
              </button>
            )}

            {canInteractInsideActiveFolder && (
              <>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.ppt,.pptx,.txt,.png,.jpg,.jpeg,.webp,.mp3,.m4a"
                  onChange={handleFileSelected}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white text-xs font-bold shadow-xs transition"
                >
                  {uploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                  <span>{uploading ? (vt.uploadingBtn || 'Đang tải lên...') : (vt.uploadDocBtn || 'Up tài liệu')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowLinkModal((v) => !v);
                    setShowNewFolder(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition"
                >
                  <Link2 className="w-3.5 h-3.5" />
                  <span>{vt.shareDocBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowNewFolder((v) => !v);
                    setShowLinkModal(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition"
                >
                  <FolderPlus className="w-3.5 h-3.5" />
                  <span>{vt.newFolderBtn || 'Thư mục mới'}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {showNewFolder && canInteractInsideActiveFolder && (
        <form
          onSubmit={handleCreateFolderSubmit}
          className="bg-white/95 rounded-2xl p-4 border-2 border-emerald-200 shadow-xs space-y-2.5"
        >
          <p className="text-xs font-extrabold text-emerald-900 flex items-center gap-1.5">
            <FolderPlus className="w-4 h-4 text-emerald-600" />
            <span>
              {activeFolder
                ? `${vt.createSubfolderInsideLabel || 'Tạo thư mục con bên trong'}: "${activeFolder.name}"`
                : (vt.createRootFolderLabel || 'Tạo thư mục mới trong Kho tài liệu')}
            </span>
          </p>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              required
              maxLength={60}
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              placeholder={vt.newFolderPlaceholder || 'Nhập tên thư mục mới (VD: Đề thi N3 năm 2026)...'}
              className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
            <select
              value={newFolderColor}
              onChange={(e) => setNewFolderColor(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white font-semibold"
            >
              <option value="indigo">Xanh dương</option>
              <option value="emerald">Xanh lá</option>
              <option value="rose">Đỏ hồng</option>
              <option value="amber">Vàng cam</option>
              <option value="sky">Xanh da trời</option>
            </select>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shrink-0"
            >
              {vt.createBtn || 'Tạo'}
            </button>
            <button
              type="button"
              onClick={() => setShowNewFolder(false)}
              className="px-3 py-2 rounded-xl bg-slate-100 text-slate-600 text-xs font-semibold shrink-0"
            >
              {t?.common?.cancel || 'Hủy'}
            </button>
          </div>
        </form>
      )}

      {showLinkModal && canInteractInsideActiveFolder && (
        <form
          onSubmit={handleSubmitShareLinkForm}
          className="bg-white/95 rounded-2xl p-4 border-2 border-indigo-200 shadow-xs space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="font-bold text-xs sm:text-sm text-indigo-950">
              {vt.shareDocBtn} {activeFolder ? `→ "${activeFolder.name}"` : ''}
            </p>
            <button
              type="button"
              onClick={() => setShowLinkModal(false)}
              className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <input
            type="text"
            required
            maxLength={120}
            value={linkTitle}
            onChange={(e) => setLinkTitle(e.target.value)}
            placeholder={vt.docNamePlaceholder || 'Tên tài liệu (VD: Giáo trình Minna I Full PDF) *'}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm"
          />

          <input
            type="url"
            required
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            placeholder={vt.docUrlPlaceholder || 'Đường dẫn chia sẻ (https://drive.google.com/...) *'}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm"
          />

          <textarea
            rows={4}
            maxLength={1000}
            value={linkNote}
            onChange={(e) => setLinkNote(e.target.value)}
            placeholder={vt.docNotePlaceholder || 'Mô tả nội dung tài liệu (hỗ trợ tối đa 4 dòng hiển thị)...'}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm resize-none focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {linkCoverUrl ? (
                <img
                  src={linkCoverUrl}
                  alt="Ảnh đại diện tệp"
                  className="w-11 h-11 rounded-xl object-cover border border-indigo-200 shrink-0"
                />
              ) : (
                <div className="w-11 h-11 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                  <ImageIcon className="w-5 h-5" />
                </div>
              )}
              <div className="min-w-0">
                <p className="font-bold text-xs text-slate-800">{vt.fileCoverLabel || 'Ảnh đại diện của Tệp (tùy chọn)'}</p>
                <p className="text-[11px] text-slate-500 truncate">
                  {vt.fileCoverHint || 'Hiển thị trực quan trên thẻ tài liệu trong Kho tài liệu & Tài liệu học tập'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <label className="cursor-pointer px-3 py-1.5 rounded-xl bg-white hover:bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold transition">
                <span>📷 {vt.pickCoverBtn || 'Chọn ảnh'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handlePickCoverImage(e, setLinkCoverUrl)}
                  className="hidden"
                />
              </label>
              {linkCoverUrl && (
                <button
                  type="button"
                  onClick={() => setLinkCoverUrl('')}
                  className="px-2 py-1.5 rounded-xl bg-slate-200 text-slate-700 text-xs font-semibold"
                >
                  {t?.common?.delete || 'Xóa'}
                </button>
              )}
            </div>
          </div>

          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={() => setShowLinkModal(false)}
              className="px-3.5 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold"
            >
              {t?.common?.cancel || 'Hủy'}
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
            >
              {vt.saveToVaultBtn || 'Lưu vào Kho tài liệu'}
            </button>
          </div>
        </form>
      )}

      <div className="bg-white/95 rounded-2xl p-3 border border-slate-200 shadow-xs flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={vt.searchDocPlaceholder || 'Tìm tên tài liệu, ghi chú hoặc người chia sẻ...'}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-2.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700"
          >
            <option value="all">{vt.allFormats || 'Mọi định dạng'}</option>
            <option value="pdf">PDF</option>
            <option value="word">Word</option>
            <option value="excel">Excel</option>
            <option value="slide">Slide</option>
            <option value="image">Hình ảnh</option>
            <option value="other">Khác</option>
          </select>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            aria-label="Chế độ danh sách"
            className={`p-2 rounded-xl border ${viewMode === 'list' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200'}`}
          >
            <List className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-label="Chế độ lưới"
            className={`p-2 rounded-xl border ${viewMode === 'grid' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200'}`}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-600 px-1">
        <button
          type="button"
          onClick={() => setCurrentFolderId(null)}
          className={`hover:text-indigo-700 ${!activeFolder ? 'text-slate-900 font-extrabold' : ''}`}
        >
          📚 {vt.rootTitle || 'Kho tài liệu của Nhất Tâm'}
        </button>
        {breadcrumbPath.map((crumb, idx) => {
          const isLast = idx === breadcrumbPath.length - 1;
          return (
            <React.Fragment key={crumb.id}>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <button
                type="button"
                onClick={() => setCurrentFolderId(crumb.id)}
                className={`hover:text-indigo-700 truncate max-w-[200px] ${
                  isLast ? 'text-indigo-700 font-extrabold' : ''
                }`}
              >
                {crumb.name}
              </button>
            </React.Fragment>
          );
        })}
      </div>

      {activeFolder && (
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setCurrentFolderId(activeFolder.parentId || null)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 shadow-2xs transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>
              {activeFolder.parentId
                ? (vt.backToParentFolder || 'Quay lại thư mục trước')
                : (vt.backToAllFolders || 'Quay lại tất cả thư mục')}
            </span>
          </button>
        </div>
      )}

      {activeFolderLockedForMe ? (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-amber-200 text-center space-y-4 shadow-sm">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center">
            <Lock className="w-7 h-7" />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h3 className="font-extrabold text-slate-900 text-base sm:text-lg">
              {activeFolder.name}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {vt.subfolderLockedDesc ||
                'Thư mục này yêu cầu duyệt quyền truy cập trước khi xem và tải tài liệu bên trong.'}
            </p>
          </div>

          {isSubfolderRequestPendingForMe(activeFolder.id) ? (
            <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs sm:text-sm font-bold">
              <Clock className="w-4 h-4 text-amber-600" />
              <span>{vt.subfolderPendingText || 'Đã gửi yêu cầu duyệt quyền truy cập (chờ Admin duyệt)'}</span>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => handleTriggerRequestSubfolder(activeFolder)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-extrabold shadow-sm transition"
            >
              <Shield className="w-4 h-4" />
              <span>{vt.requestSubfolderAccessBtn || 'Xin duyệt quyền truy cập'}</span>
            </button>
          )}
        </div>
      ) : (
        <>
          {orderedChildFolders.length > 0 && (
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  {activeFolder
                    ? `${vt.subfoldersHeading || 'Thư mục con'} (${orderedChildFolders.length})`
                    : `${vt.foldersHeading || 'Thư mục'} (${orderedChildFolders.length})`}
                </p>
                <ReorderToolbar
                  controller={folderReorderCtrl}
                  t={t}
                  label={vt.reorderFoldersBtn || t?.reorder?.startBtn || 'Sắp xếp vị trí'}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {orderedChildFolders.map((folder, fIdx) => {
                  const cntFiles = fileCountByFolder[folder.id] || 0;
                  const cntSub = subfolderCountByFolder[folder.id] || 0;
                  const colorCls = FOLDER_COLORS[folder.color] || FOLDER_COLORS.indigo;
                  const needsApproval = isProtectedSubfolder(folder) && !hasAccessToFolder(folder);
                  const pendingMine = isSubfolderRequestPendingForMe(folder.id);

                  return (
                    <div
                      key={folder.id}
                      className={`p-3.5 rounded-2xl border bg-white/95 hover:shadow-md transition flex flex-col justify-between gap-2.5 ${
                        needsApproval ? 'border-amber-200' : 'border-slate-200'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          disabled={folderReorderCtrl.isReordering}
                          onClick={() => setCurrentFolderId(folder.id)}
                          className="flex items-center gap-2.5 min-w-0 flex-1 text-left"
                        >
                          <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 relative ${colorCls}`}>
                            <Folder className="w-5 h-5" />
                            {needsApproval && (
                              <Lock className="w-3.5 h-3.5 text-amber-700 bg-white rounded-full p-0.5 absolute -bottom-1 -right-1 shadow-xs" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="font-bold text-sm text-slate-900 truncate">{folder.name}</p>
                            <p className="text-[11px] text-slate-500 truncate">
                              {cntFiles} {vt.filesUnit || 'tệp'}
                              {cntSub > 0 ? ` • ${cntSub} ${vt.subfoldersUnit || 'thư mục con'}` : ''}
                            </p>
                          </div>
                        </button>

                        {!folder.isDefault && canDeleteAdmin && !folderReorderCtrl.isReordering && (
                          <button
                            type="button"
                            onClick={() => onDeleteVaultFolder && onDeleteVaultFolder(folder.id)}
                            title={vt.deleteFolderTitle || 'Xóa thư mục'}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      {folderReorderCtrl.isReordering && (
                        <div className="pt-1 flex justify-end">
                          <ReorderItemButtons
                            itemId={folder.id}
                            index={fIdx}
                            total={orderedChildFolders.length}
                            onMove={folderReorderCtrl.moveItem}
                            t={t}
                          />
                        </div>
                      )}

                      {!folderReorderCtrl.isReordering && needsApproval && isVolunteerTeacher && (
                        <div className="pt-1 border-t border-slate-100">
                          {pendingMine ? (
                            <span className="w-full py-1.5 px-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-bold inline-flex items-center justify-center gap-1">
                              <Clock className="w-3 h-3 text-amber-600" />
                              <span>{vt.subfolderPendingShort || 'Chờ Admin duyệt'}</span>
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleTriggerRequestSubfolder(folder)}
                              className="w-full py-1.5 px-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-[11px] font-extrabold inline-flex items-center justify-center gap-1 transition"
                            >
                              <Shield className="w-3 h-3" />
                              <span>{vt.requestSubfolderAccessBtn || 'Xin duyệt quyền truy cập'}</span>
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                {activeFolder
                  ? `${vt.filesInFolderPrefix || 'Tệp trong'} "${activeFolder.name}"`
                  : (vt.allDocumentsLabel || 'Tất cả tài liệu')}{' '}
                ({visibleFiles.length})
              </p>
              <ReorderToolbar
                controller={fileReorderCtrl}
                t={t}
                label={vt.reorderFilesBtn || t?.reorder?.startBtn || 'Sắp xếp vị trí'}
              />
            </div>

            {visibleFiles.length === 0 ? (
              <div className="bg-white/95 rounded-2xl p-8 border border-slate-200 text-center space-y-2">
                <p className="font-bold text-sm text-slate-800">
                  {vt.emptyFolderTitle || 'Chưa có tài liệu nào trong mục này'}
                </p>
                <p className="text-xs text-slate-500">
                  {canInteractInsideActiveFolder
                    ? `Nhấn nút "${vt.uploadDocBtn || 'Up tài liệu'}" (≤ 700 KB), "${vt.newFolderBtn || 'Thư mục mới'}" hoặc "${vt.shareDocBtn}" để đưa dữ liệu vào thư mục này.`
                    : (vt.emptyFolderGuestDesc || 'Tài liệu được đội ngũ giảng viên và quản trị viên chia sẻ sẽ xuất hiện tại đây.')}
                </p>
              </div>
            ) : (
              <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3' : 'space-y-2.5'}>
                {visibleFiles.map((item, idx) => {
                  const catKey = item.category || detectFileCategory(item.name, item.mimeType);
                  const meta = FILE_TYPE_META[catKey] || FILE_TYPE_META.other;
                  const folderObj = allFolders.find((f) => f.id === (item.folderId || 'folder_general'));
                  const canDeleteThis = canDeleteAdmin || item.uploaderId === currentUser.id;
                  const canEditThis = isSuperOrDeputyViewer || item.uploaderId === currentUser.id;
                  const fileAllowed = isProtectedSubfolder(folderObj)
                    ? hasAccessToFolder(folderObj)
                    : canTransfer;

                  return (
                    <div
                      key={item.id}
                      className={`bg-white/95 rounded-2xl p-3.5 border border-slate-200 shadow-xs flex ${
                        viewMode === 'grid' ? 'flex-col justify-between gap-3' : 'flex-col sm:flex-row sm:items-center justify-between gap-3'
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        {item.coverUrl ? (
                          <img
                            src={item.coverUrl}
                            alt={item.name}
                            className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0 shadow-2xs"
                          />
                        ) : (
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-extrabold text-[11px] ${meta.badge}`}>
                            {meta.label}
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="font-bold text-sm text-slate-900 break-words leading-snug">
                            {item.name}
                          </p>
                          <div className="flex flex-wrap items-center gap-1.5 mt-1 text-xs text-slate-500">
                            <span>{formatFileSize(item.sizeBytes)}</span>
                            <span>•</span>
                            <span>{vt.byAuthorPrefix || 'Bởi'} {item.uploaderName}</span>
                            {folderObj && !activeFolder && (
                              <>
                                <span>•</span>
                                <span className="text-indigo-700 font-semibold">{folderObj.name}</span>
                              </>
                            )}
                          </div>
                          {item.note && (
                            <p className="text-xs text-slate-600 mt-1 whitespace-pre-line line-clamp-4">
                              {item.note}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 flex-wrap self-end sm:self-center shrink-0">
                        {fileReorderCtrl.isReordering ? (
                          <ReorderItemButtons
                            itemId={item.id}
                            index={idx}
                            total={visibleFiles.length}
                            onMove={fileReorderCtrl.moveItem}
                            t={t}
                          />
                        ) : (
                          <>
                            {canShareOrUnshareWelfare && (
                              item.sharedToWelfare ? (
                                <button
                                  type="button"
                                  onClick={() => setPendingUnshareDoc(item)}
                                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 transition"
                                >
                                  <X className="w-3.5 h-3.5" />
                                  <span>{vt.unshareWelfareBtn || 'Huỷ chia sẻ'}</span>
                                </button>
                              ) : (
                                onShareVaultFileToWelfare && (
                                  <button
                                    type="button"
                                    onClick={() => setPendingShareDoc(item)}
                                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 transition"
                                  >
                                    <Share2 className="w-3.5 h-3.5" />
                                    <span>{vt.shareToWelfareShortBtn || 'Chia sẻ'}</span>
                                  </button>
                                )
                              )
                            )}

                            {canEditThis && (
                              <button
                                type="button"
                                onClick={() => handleOpenEditDoc(item)}
                                title={t?.common?.edit || 'Sửa'}
                                className="p-2 rounded-xl text-slate-500 hover:text-indigo-700 hover:bg-indigo-50 border border-transparent hover:border-indigo-200 transition"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => handleDownloadClick(item)}
                              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                                fileAllowed
                                  ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                              }`}
                            >
                              {fileAllowed ? (
                                item.externalUrl ? <ExternalLink className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />
                              ) : (
                                <Lock className="w-3.5 h-3.5" />
                              )}
                              <span>{item.externalUrl ? (vt.openFileBtn || 'Mở') : (vt.downloadBtn || 'Tải về')}</span>
                            </button>

                            {canDeleteThis && (
                              confirmDeleteFileId === item.id ? (
                                <div className="inline-flex items-center gap-1 bg-rose-50 border border-rose-200 rounded-lg px-2 py-1 text-xs">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (onDeleteVaultFile) onDeleteVaultFile(item.id);
                                      setConfirmDeleteFileId(null);
                                    }}
                                    className="font-bold text-rose-700"
                                  >
                                    {t?.common?.delete || 'Xóa'}
                                  </button>
                                  <span className="text-slate-300">|</span>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteFileId(null)}
                                    className="text-slate-500"
                                  >
                                    {t?.common?.cancel || 'Hủy'}
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteFileId(item.id)}
                                  title="Xóa tài liệu"
                                  className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {hasMoreVaultFiles && onLoadMoreVaultFiles && (
              <div className="pt-2 flex justify-center">
                <button
                  type="button"
                  disabled={loadingMoreVaultFiles}
                  onClick={onLoadMoreVaultFiles}
                  className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5 shadow-2xs transition"
                >
                  {loadingMoreVaultFiles && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{vt.loadMoreFilesBtn || 'Tải thêm tài liệu'}</span>
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {showPermModal && canApproveRequests && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[90] bg-slate-900/65  flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[85dvh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-5 py-4 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h4 className="font-bold text-sm">{vt.permModalTitle || 'Quản Lý & Duyệt Quyền Truy Cập'}</h4>
                <p className="text-[11px] text-slate-300 mt-0.5">
                  {vt.permModalSub || 'Duyệt quyền Kho tài liệu chung và từng thư mục con cho Giáo viên thiện nguyện'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPermModal(false)}
                className="p-1 text-slate-300 hover:text-white rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 bg-slate-100 p-1.5 border-b border-slate-200 text-xs font-bold">
              <button
                type="button"
                onClick={() => setPermTab('vault')}
                className={`py-2 px-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                  permTab === 'vault' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                <span>{vt.permTabGeneral || 'Kho tài liệu chung'}</span>
                {pendingVaultRequests.length > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[10px]">
                    {pendingVaultRequests.length}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setPermTab('subfolders')}
                className={`py-2 px-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                  permTab === 'subfolders' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                <span>{vt.permTabSubfolders || 'Thư mục con'}</span>
                {pendingSubfolderAdminEntries.length > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[10px]">
                    {pendingSubfolderAdminEntries.length}
                  </span>
                )}
              </button>
            </div>

            {permTab === 'vault' ? (
              <>
                <div className="p-3 border-b border-slate-200 bg-slate-50">
                  <input
                    type="text"
                    value={permQuery}
                    onChange={(e) => setPermQuery(e.target.value)}
                    placeholder={vt.searchTeacherPlaceholder || 'Tìm Giáo viên thiện nguyện theo tên hoặc ID...'}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
                <div className="flex-1 overflow-y-auto divide-y divide-slate-100 p-3 space-y-1">
                  {eligibleUsersForGrant.length === 0 ? (
                    <p className="py-8 text-center text-xs text-slate-500">
                      {vt.noTeacherMatch || 'Không có tài khoản Giáo viên thiện nguyện nào phù hợp.'}
                    </p>
                  ) : (
                    eligibleUsersForGrant.map((u) => {
                      const granted = Boolean(u.docVaultApproved);
                      const isPending = !granted && u.vaultAccessRequest?.status === 'pending';
                      return (
                        <div
                          key={u.id}
                          className={`py-2.5 px-2.5 rounded-xl flex items-center justify-between gap-2 text-xs ${
                            isPending ? 'bg-amber-50/70 border border-amber-200' : ''
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="font-bold text-slate-900 truncate flex items-center gap-1.5">
                              <span>{u.name}</span>
                              {isPending && (
                                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-amber-500 text-white">
                                  {vt.requestingBadge || 'Đang gửi yêu cầu'}
                                </span>
                              )}
                            </p>
                            <p className="text-[11px] text-slate-500">
                              @{u.username} • {MEMBER_TYPE_LABELS[u.memberType] || 'Giáo viên thiện nguyện'}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setPendingVaultPermConfirm({
                                user: u,
                                action: granted ? 'revoke' : 'approve'
                              })
                            }
                            className={`shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl font-bold transition ${
                              granted
                                ? 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                                : 'bg-indigo-600 text-white hover:bg-indigo-700'
                            }`}
                          >
                            {granted ? (
                              <span>⛔️ {vt.revokeAccessBtn || 'Huỷ cấp quyền'}</span>
                            ) : (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>{vt.grantAccessBtn || 'Duyệt quyền'}</span>
                              </>
                            )}
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>
              </>
            ) : (
              <div className="flex-1 overflow-y-auto p-3.5 space-y-4">
                <div className="space-y-2">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-800">
                    {vt.pendingSubfolderHeading || 'Yêu cầu duyệt quyền Thư mục con'} ({pendingSubfolderAdminEntries.length})
                  </p>
                  {pendingSubfolderAdminEntries.length === 0 ? (
                    <p className="text-xs text-slate-500 py-3 text-center bg-slate-50 rounded-xl border border-slate-200">
                      {vt.noPendingSubfolderReq || 'Hiện chưa có yêu cầu duyệt quyền thư mục con nào.'}
                    </p>
                  ) : (
                    pendingSubfolderAdminEntries.map((entry) => (
                      <div
                        key={entry.key}
                        className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="font-extrabold text-slate-900 truncate">
                            {entry.user.name} <span className="font-normal text-slate-500">(@{entry.user.username})</span>
                          </p>
                          <p className="text-[11px] text-indigo-800 font-bold truncate mt-0.5">
                            📁 {entry.folderName}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              setPendingSubfolderAdminConfirm({ ...entry, action: 'approve' })
                            }
                            className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                          >
                            {vt.approveBtn || 'Duyệt'}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setPendingSubfolderAdminConfirm({ ...entry, action: 'revoke' })
                            }
                            className="px-2.5 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold"
                          >
                            {vt.rejectBtn || 'Từ chối'}
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="space-y-2">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
                    {vt.approvedSubfolderHeading || 'Quyền Thư mục con đã cấp'} ({approvedSubfolderAdminEntries.length})
                  </p>
                  {approvedSubfolderAdminEntries.length === 0 ? (
                    <p className="text-xs text-slate-500 py-3 text-center bg-slate-50 rounded-xl border border-slate-200">
                      {vt.noApprovedSubfolderYet || 'Chưa cấp quyền thư mục con nào.'}
                    </p>
                  ) : (
                    approvedSubfolderAdminEntries.map((entry) => (
                      <div
                        key={entry.key}
                        className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="font-bold text-slate-900 truncate">
                            {entry.user.name} <span className="font-normal text-slate-500">(@{entry.user.username})</span>
                          </p>
                          <p className="text-[11px] text-emerald-700 font-semibold truncate">
                            📁 {entry.folderName}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setPendingSubfolderAdminConfirm({ ...entry, action: 'revoke' })
                          }
                          className="shrink-0 px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold"
                        >
                          ⛔️ {vt.revokeAccessBtn || 'Huỷ cấp quyền'}
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {pendingSubfolderReqConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[105] bg-slate-950/65  flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-amber-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                    {vt.confirmSubfolderReqTitle || 'Xác nhận xin duyệt quyền truy cập'}
                  </h4>
                  <p className="text-xs text-amber-800 font-bold truncate">
                    📁 {pendingSubfolderReqConfirm.name}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingSubfolderReqConfirm(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-3.5">
              {vt.confirmSubfolderReqDesc ||
                'Bạn có chắc chắn muốn gửi yêu cầu duyệt quyền truy cập vào thư mục này tới Admin không?'}
            </p>
            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingSubfolderReqConfirm(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold"
              >
                {t?.common?.cancel || 'Hủy'}
              </button>
              <button
                type="button"
                onClick={handleConfirmDirectSubfolderRequest}
                className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-extrabold"
              >
                {vt.sendReqConfirmBtn || 'Gửi yêu cầu'}
              </button>
            </div>
          </div>
        </div>
      )}

      {swapSlotModalTarget && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[105] bg-slate-950/80 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-rose-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                    {vt.swapRequiredTitle || 'Chọn 1 quyền truy cập hiện có để xóa'}
                  </h4>
                  <p className="text-xs text-indigo-700 font-bold truncate">
                    {vt.swapNewTargetPrefix || 'Thư mục muốn xin thêm'}: 📁 {swapSlotModalTarget.name}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSwapSlotModalTarget(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-rose-50/70 border border-rose-200 rounded-xl p-3">
              {vt.swapRequiredDesc ||
                'Để tiếp tục gửi yêu cầu quyền truy cập vào thư mục mới này, bạn cần chọn xóa 1 quyền truy cập thư mục hiện có bên dưới:'}
            </p>

            <div className="space-y-2">
              {myOccupiedSubfolderSlots.map((slot) => {
                const picked = selectedSlotToRemove === slot.folderId;
                return (
                  <button
                    key={slot.folderId}
                    type="button"
                    onClick={() => setSelectedSlotToRemove(slot.folderId)}
                    className={`w-full p-3 rounded-xl border-2 text-left flex items-center justify-between gap-2 transition ${
                      picked
                        ? 'border-rose-600 bg-rose-50/60'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-bold text-xs sm:text-sm text-slate-900 truncate">
                        📁 {slot.folderName}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {slot.status === 'approved'
                          ? (vt.slotStatusApproved || 'Đang có quyền truy cập')
                          : (vt.slotStatusPending || 'Đang chờ duyệt quyền')}
                      </p>
                    </div>
                    <span
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        picked ? 'border-rose-600 bg-rose-600 text-white' : 'border-slate-300'
                      }`}
                    >
                      {picked && <Check className="w-3 h-3" />}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setSwapSlotModalTarget(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold"
              >
                {t?.common?.cancel || 'Hủy'}
              </button>
              <button
                type="button"
                disabled={!selectedSlotToRemove}
                onClick={handleProceedSwapToConfirm}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-45 text-white text-xs sm:text-sm font-extrabold"
              >
                {vt.swapContinueBtn || 'Tiếp tục'}
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmSwapPayload && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[110] bg-slate-950/75  flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-rose-300 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                  <Trash2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-rose-900 text-sm sm:text-base">
                    {vt.swapConfirmTitle || 'Xác nhận xóa quyền truy cập cũ'}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {vt.swapConfirmSub || 'Vui lòng kiểm tra kỹ để tránh thao tác nhầm'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setConfirmSwapPayload(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs sm:text-sm text-slate-700">
              <p>
                {vt.swapWillRemoveLabel || 'Thư mục sẽ xóa quyền'}:{' '}
                <strong className="text-rose-700">📁 {confirmSwapPayload.oldSlot.folderName}</strong>
              </p>
              <p>
                {vt.swapWillRequestLabel || 'Thư mục sẽ gửi yêu cầu duyệt mới'}:{' '}
                <strong className="text-indigo-700">📁 {confirmSwapPayload.newFolder.name}</strong>
              </p>
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setConfirmSwapPayload(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold"
              >
                {t?.common?.cancel || 'Hủy'}
              </button>
              <button
                type="button"
                onClick={handleConfirmSwapExecute}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-extrabold"
              >
                {vt.swapConfirmBtn || 'Xác nhận xóa & Gửi yêu cầu'}
              </button>
            </div>
          </div>
        </div>
      )}

      {editingDoc && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[95] bg-slate-900/65  flex items-center justify-center p-4"
        >
          <form
            onSubmit={handleSubmitEditDocForm}
            className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-indigo-200 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                {vt.editDocModalTitle || 'Chỉnh sửa thông tin tài liệu'}
              </h4>
              <button
                type="button"
                onClick={() => setEditingDoc(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <input
              type="text"
              required
              maxLength={120}
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              placeholder={vt.docNamePlaceholder || 'Tên tài liệu *'}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm"
            />

            {editingDoc.externalUrl !== undefined && (
              <input
                type="url"
                value={editUrl}
                onChange={(e) => setEditUrl(e.target.value)}
                placeholder={vt.docUrlPlaceholder || 'Đường dẫn chia sẻ'}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm"
              />
            )}

            <textarea
              rows={4}
              maxLength={1000}
              value={editNote}
              onChange={(e) => setEditNote(e.target.value)}
              placeholder={vt.docNotePlaceholder || 'Mô tả tài liệu (4 dòng)...'}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm resize-none"
            />

            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                {editCoverUrl ? (
                  <img src={editCoverUrl} alt="Ảnh đại diện" className="w-10 h-10 rounded-lg object-cover border" />
                ) : (
                  <div className="w-10 h-10 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center">
                    <ImageIcon className="w-4 h-4" />
                  </div>
                )}
                <span className="text-xs font-bold text-slate-700 truncate">{vt.fileCoverLabel || 'Ảnh đại diện tệp'}</span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <label className="cursor-pointer px-2.5 py-1 rounded-lg bg-white border border-indigo-200 text-indigo-700 text-xs font-bold">
                  <span>📷</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handlePickCoverImage(e, setEditCoverUrl)}
                    className="hidden"
                  />
                </label>
                {editCoverUrl && (
                  <button
                    type="button"
                    onClick={() => setEditCoverUrl('')}
                    className="px-2 py-1 rounded-lg bg-slate-200 text-slate-700 text-xs font-semibold"
                  >
                    {t?.common?.delete || 'Xóa'}
                  </button>
                )}
              </div>
            </div>

            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setEditingDoc(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold"
              >
                {t?.common?.cancel || 'Hủy'}
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold"
              >
                {t?.common?.save || 'Lưu'}
              </button>
            </div>
          </form>
        </div>
      )}

      {pendingConfirmShareLink && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[105] bg-slate-950/80 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-indigo-200 space-y-4">
            <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
              {vt.confirmSaveShareDocTitle || 'Xác nhận lưu tài liệu chia sẻ'}
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-3">
              {vt.confirmSaveShareDocDesc || 'Bạn có chắc chắn muốn lưu tài liệu này vào Kho tài liệu không?'}:{' '}
              <strong className="text-slate-900">{pendingConfirmShareLink.name}</strong>
            </p>
            <div className="flex gap-2.5">
              <button type="button" onClick={() => setPendingConfirmShareLink(null)} className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">
                {t?.common?.cancel || 'Hủy'}
              </button>
              <button type="button" onClick={handleConfirmSaveShareLink} className="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-extrabold">
                {t?.common?.confirm || 'Xác nhận'}
              </button>
            </div>
          </div>
        </div>
      )}

      {pendingConfirmEditDoc && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[105] bg-slate-950/80 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-indigo-200 space-y-4">
            <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
              {vt.confirmEditDocTitle || 'Xác nhận chỉnh sửa tài liệu'}
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-3">
              {vt.confirmEditDocDesc || 'Bạn có chắc chắn muốn lưu các thay đổi cho tài liệu'}{' '}
              <strong className="text-slate-900">{pendingConfirmEditDoc.name}</strong>?
            </p>
            <div className="flex gap-2.5">
              <button type="button" onClick={() => setPendingConfirmEditDoc(null)} className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">
                {t?.common?.cancel || 'Hủy'}
              </button>
              <button type="button" onClick={handleConfirmApplyEditDoc} className="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-extrabold">
                {t?.common?.confirm || 'Xác nhận'}
              </button>
            </div>
          </div>
        </div>
      )}

      {pendingShareDoc && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[105] bg-slate-950/80 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-rose-200 space-y-4">
            <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
              {vt.confirmShareWelfareTitle || 'Xác nhận chia sẻ vào Tài liệu học tập'}
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 bg-rose-50/60 border border-rose-200 rounded-xl p-3">
              <strong>{pendingShareDoc.name}</strong> {vt.confirmShareWelfareDesc || 'sẽ hiển thị trong thư mục 📒 Tài liệu học tập để toàn thể thành viên cùng xem.'}
            </p>
            <div className="flex gap-2.5">
              <button type="button" onClick={() => setPendingShareDoc(null)} className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">
                {t?.common?.cancel || 'Hủy'}
              </button>
              <button
                type="button"
                onClick={async () => {
                  const target = pendingShareDoc;
                  setPendingShareDoc(null);
                  if (onShareVaultFileToWelfare) await onShareVaultFileToWelfare(target.id);
                }}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold"
              >
                {vt.confirmShareBtn || 'Xác nhận chia sẻ'}
              </button>
            </div>
          </div>
        </div>
      )}

      {pendingUnshareDoc && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[105] bg-slate-950/80 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-amber-200 space-y-4">
            <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
              {vt.confirmUnshareWelfareTitle || 'Xác nhận huỷ chia sẻ tài liệu'}
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 bg-amber-50/70 border border-amber-200 rounded-xl p-3">
              {vt.confirmUnshareWelfareDesc || 'Bạn có chắc chắn muốn gỡ tài liệu này khỏi thư mục 📒 Tài liệu học tập không?'}{' '}
              <strong className="text-slate-900">{pendingUnshareDoc.name}</strong>
            </p>
            <div className="flex gap-2.5">
              <button type="button" onClick={() => setPendingUnshareDoc(null)} className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">
                {t?.common?.cancel || 'Hủy'}
              </button>
              <button type="button" onClick={handleConfirmUnshareWelfare} className="flex-1 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold">
                {vt.confirmUnshareBtn || 'Xác nhận huỷ chia sẻ'}
              </button>
            </div>
          </div>
        </div>
      )}

      {pendingVaultPermConfirm && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[105] bg-slate-950/80 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-slate-200 space-y-4">
            <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
              {pendingVaultPermConfirm.action === 'revoke'
                ? (vt.confirmRevokeVaultTitle || 'Xác nhận huỷ cấp quyền Kho tài liệu')
                : (vt.confirmApproveVaultTitle || 'Xác nhận duyệt quyền truy cập Kho tài liệu')}
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-3">
              <strong>{pendingVaultPermConfirm.user.name}</strong> (@{pendingVaultPermConfirm.user.username})
            </p>
            <div className="flex gap-2.5">
              <button type="button" onClick={() => setPendingVaultPermConfirm(null)} className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">
                {t?.common?.cancel || 'Hủy'}
              </button>
              <button
                type="button"
                onClick={async () => {
                  const target = pendingVaultPermConfirm;
                  setPendingVaultPermConfirm(null);
                  if (target.action === 'approve' && target.user.vaultAccessRequest?.status === 'pending' && onRespondVaultRequest) {
                    await onRespondVaultRequest(target.user.id, true);
                  } else if (onToggleVaultPermission) {
                    await onToggleVaultPermission(target.user.id);
                  }
                }}
                className={`flex-1 py-2.5 rounded-xl text-white text-xs font-extrabold ${
                  pendingVaultPermConfirm.action === 'revoke' ? 'bg-rose-600 hover:bg-rose-700' : 'bg-indigo-600 hover:bg-indigo-700'
                }`}
              >
                {t?.common?.confirm || 'Xác nhận'}
              </button>
            </div>
          </div>
        </div>
      )}

      {pendingSubfolderAdminConfirm && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[105] bg-slate-950/80 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-slate-200 space-y-4">
            <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
              {pendingSubfolderAdminConfirm.action === 'approve'
                ? (vt.confirmApproveSubfolderTitle || 'Xác nhận duyệt quyền Thư mục con')
                : (vt.confirmRevokeSubfolderTitle || 'Xác nhận huỷ / từ chối quyền Thư mục con')}
            </h4>
            <div className="text-xs sm:text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1">
              <p><strong>{pendingSubfolderAdminConfirm.user.name}</strong> (@{pendingSubfolderAdminConfirm.user.username})</p>
              <p className="text-indigo-700 font-bold">📁 {pendingSubfolderAdminConfirm.folderName}</p>
            </div>
            <div className="flex gap-2.5">
              <button type="button" onClick={() => setPendingSubfolderAdminConfirm(null)} className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">
                {t?.common?.cancel || 'Hủy'}
              </button>
              <button
                type="button"
                onClick={async () => {
                  const target = pendingSubfolderAdminConfirm;
                  setPendingSubfolderAdminConfirm(null);
                  if (target.action === 'approve') {
                    await approveSubfolderAccessInFirestore(target.user.id, target.folderId);
                    if (showToast) showToast(`✓ Đã duyệt quyền thư mục "${target.folderName}" cho ${target.user.name}!`);
                  } else {
                    await revokeSubfolderAccessInFirestore(target.user.id, target.folderId);
                    if (showToast) showToast(`Đã thu hồi / từ chối quyền thư mục "${target.folderName}" của ${target.user.name}.`);
                  }
                }}
                className={`flex-1 py-2.5 rounded-xl text-white text-xs font-extrabold ${
                  pendingSubfolderAdminConfirm.action === 'approve' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-rose-600 hover:bg-rose-700'
                }`}
              >
                {t?.common?.confirm || 'Xác nhận'}
              </button>
            </div>
          </div>
        </div>
      )}

      <ReorderConfirmModals controller={folderReorderCtrl} t={t} />
      <ReorderConfirmModals controller={fileReorderCtrl} t={t} />
    </div>
  );
}
