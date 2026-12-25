import { useState } from 'react';
import { Heart, Bookmark, Flag, MessageSquare, Plus, Share2, Send, UserPlus, UserCheck, X } from 'lucide-react';
import { useTravelStore } from '@/src/stores/useTravelStore';
import { getMessages } from '@/src/messages';
import { IMG } from '@/src/data/mockData';
import { SafeImage } from '@/src/components/shared/SafeImage';

export function CommunityPage() {
  const {
    locale,
    communityPosts,
    user,
    following,
    toggleFollow,
    sendDirectMessage,
    addCommunityPost,
    toggleLikePost,
    toggleSavePost,
    addCommentToPost,
    moderatePost,
    pushToast,
  } = useTravelStore();
  const t = getMessages(locale);

  const [showCreate, setShowCreate] = useState(false);
  const [filterTab, setFilterTab] = useState<'all' | 'saved' | 'following'>('all');
  const [title, setTitle] = useState('');
  const [locationLabel, setLocationLabel] = useState('Samarkand');
  const [caption, setCaption] = useState('');
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [dmTarget, setDmTarget] = useState<string | null>(null);
  const [dmText, setDmText] = useState('');

  const filteredPosts = communityPosts.filter((post) => {
    if (filterTab === 'saved') return post.savedByMe;
    if (filterTab === 'following') return following.includes(post.authorHandle);
    return true;
  });

  const handleShare = async (postId: string, postTitle: string) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#/${locale}/community?post=${postId}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      pushToast(t.common.copied, 'success');
    } catch {
      pushToast(postTitle, 'info');
    }
  };

  const handleSendDm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dmTarget || !dmText.trim()) return;
    sendDirectMessage(dmTarget, dmText.trim());
    setDmText('');
    setDmTarget(null);
    pushToast(
      locale === 'uz' ? 'Xabar yuborildi (demo)' : locale === 'ru' ? 'Сообщение отправлено (демо)' : 'Message sent to inbox (demo)',
      'success',
    );
  };

  const publish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !caption.trim()) return;
    addCommunityPost({
      id: `post-${Date.now()}`,
      authorName: user?.name ?? 'Guest Traveler',
      authorHandle: '@traveluz_member',
      authorCity: user?.city ?? 'Tashkent',
      title: title.trim(),
      caption: caption.trim(),
      locationLabel: locationLabel.trim() || 'Uzbekistan',
      image: locationLabel.toLowerCase().includes('bukh')
        ? IMG.bukhara
        : locationLabel.toLowerCase().includes('khiv')
        ? IMG.khiva
        : locationLabel.toLowerCase().includes('char')
        ? IMG.charvak
        : IMG.registan,
      likes: 1,
      likedByMe: true,
      savedByMe: false,
      createdAt: new Date().toISOString().slice(0, 10),
      status: 'approved',
      comments: [],
    });
    setTitle('');
    setCaption('');
    setShowCreate(false);
    pushToast(t.common.saved, 'success');
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 border-b border-[#123B5D]/10 dark:border-white/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA] sm:text-4xl">
            {t.community.title}
          </h1>
          <p className="mt-2 max-w-xl text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{t.community.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => setShowCreate((s) => !s)}
          className="inline-flex items-center gap-2 rounded-md bg-[#123B5D] px-4 py-2.5 text-sm font-semibold text-white dark:bg-[#C8A45D] dark:text-[#0B1420] whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          <span>{t.community.createPost}</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          {([
            ['all', locale === 'uz' ? 'Barchasi' : locale === 'ru' ? 'Все' : 'All Stories'],
            ['following', `${locale === 'uz' ? 'Kuzatilayotgan' : locale === 'ru' ? 'Подписки' : 'Following'} (${following.length})`],
            ['saved', locale === 'uz' ? 'Saqlangan' : locale === 'ru' ? 'Сохраненные' : 'Saved'],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilterTab(key)}
              className={`rounded-md border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                filterTab === key
                  ? 'border-[#123B5D] bg-[#123B5D] text-white dark:border-[#C8A45D] dark:bg-[#C8A45D] dark:text-[#0B1420]'
                  : 'border-[#123B5D]/15 dark:border-white/15 hover:border-[#C8A45D]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {showCreate && (
        <form onSubmit={publish} className="mt-6 rounded-lg border border-[#C8A45D]/40 bg-[#F3F5F7]/70 dark:bg-[#142235] p-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder={t.community.postTitle} className="rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 text-sm" />
            <input required value={locationLabel} onChange={(e) => setLocationLabel(e.target.value)} placeholder={t.community.postLocation} className="rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 text-sm" />
          </div>
          <textarea required rows={3} value={caption} onChange={(e) => setCaption(e.target.value)} placeholder={t.community.postCaption} className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 text-sm" />
          <div className="flex gap-3">
            <button type="submit" className="rounded-md bg-[#123B5D] px-5 py-2 text-sm font-semibold text-white dark:bg-[#C8A45D] dark:text-[#0B1420]">{t.community.publish}</button>
            <button type="button" onClick={() => setShowCreate(false)} className="rounded-md border border-[#123B5D]/20 dark:border-white/20 px-4 py-2 text-sm">{t.common.cancel}</button>
          </div>
        </form>
      )}

      <div className="mt-8 space-y-8">
        {filteredPosts.length === 0 ? (
          <div className="rounded-lg border border-dashed border-[#123B5D]/20 dark:border-white/20 p-10 text-center text-sm text-[#172B3A]/65 dark:text-[#F5F7FA]/65">
            {locale === 'uz' ? 'Bu bo‘limda hali postlar yo‘q.' : locale === 'ru' ? 'В этом разделе пока нет публикаций.' : 'No stories in this view yet. Try following a traveler or saving a post.'}
          </div>
        ) : (
          filteredPosts.map((post) => {
            const isFollowing = following.includes(post.authorHandle);
            return (
              <article key={post.id} className="overflow-hidden rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235]">
                <div className="aspect-[16/9] max-h-[420px] overflow-hidden bg-[#0B1420]">
                  <SafeImage src={post.image} alt={post.title} className="h-full w-full object-cover" />
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
                    <span>
                      <strong className="text-[#123B5D] dark:text-[#DFC48B]">{post.authorName}</strong> · {post.authorHandle} · {post.locationLabel} · {post.createdAt}
                    </span>
                    <div className="flex items-center gap-2">
                      {post.status === 'flagged' && <span className="text-amber-600 font-semibold">Pending Review</span>}
                      <button
                        type="button"
                        onClick={() => {
                          toggleFollow(post.authorHandle);
                          pushToast(isFollowing ? `Unfollowed ${post.authorHandle}` : `Following ${post.authorHandle}`, 'info');
                        }}
                        className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 font-semibold transition-colors ${
                          isFollowing
                            ? 'border-[#C8A45D] text-[#123B5D] dark:text-[#DFC48B]'
                            : 'border-[#123B5D]/15 dark:border-white/15 hover:border-[#C8A45D]'
                        }`}
                      >
                        {isFollowing ? <UserCheck className="h-3.5 w-3.5 text-[#C8A45D]" /> : <UserPlus className="h-3.5 w-3.5" />}
                        <span>{isFollowing ? (locale === 'uz' ? 'Kuzatilmoqda' : locale === 'ru' ? 'Вы подписаны' : 'Following') : (locale === 'uz' ? 'Kuzatish' : locale === 'ru' ? 'Подписаться' : 'Follow')}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDmTarget(post.authorName)}
                        className="inline-flex items-center gap-1 rounded-md border border-[#123B5D]/15 dark:border-white/15 px-2.5 py-1 font-semibold hover:border-[#C8A45D]"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>{locale === 'uz' ? 'Xabar' : locale === 'ru' ? 'Написать' : 'Message'}</span>
                      </button>
                    </div>
                  </div>
                  <h2 className="mt-3 font-display text-xl font-bold text-[#172B3A] dark:text-[#F5F7FA]">{post.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#172B3A]/80 dark:text-[#F5F7FA]/80">{post.caption}</p>

                  <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-[#123B5D]/10 dark:border-white/10 pt-4 text-sm">
                    <button
                      type="button"
                      onClick={() => toggleLikePost(post.id)}
                      className="inline-flex items-center gap-1.5 font-medium hover:text-[#C8A45D]"
                    >
                      <Heart className={`h-4 w-4 ${post.likedByMe ? 'fill-[#C8A45D] text-[#C8A45D]' : ''}`} />
                      <span className="tabular-nums">{post.likes}</span>
                    </button>
                    <span className="inline-flex items-center gap-1.5 text-[#172B3A]/65 dark:text-[#F5F7FA]/65">
                      <MessageSquare className="h-4 w-4" />
                      <span className="tabular-nums">{post.comments.length}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleSavePost(post.id)}
                      className="inline-flex items-center gap-1.5 font-medium hover:text-[#C8A45D]"
                    >
                      <Bookmark className={`h-4 w-4 ${post.savedByMe ? 'fill-[#C8A45D] text-[#C8A45D]' : ''}`} />
                      <span>{post.savedByMe ? t.common.saved : t.common.save}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleShare(post.id, post.title)}
                      className="inline-flex items-center gap-1.5 font-medium hover:text-[#C8A45D]"
                    >
                      <Share2 className="h-4 w-4" />
                      <span>{t.common.copyLink}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        moderatePost(post.id, 'flagged');
                        pushToast(t.community.reported, 'info');
                      }}
                      className="ml-auto inline-flex items-center gap-1 text-xs text-[#172B3A]/55 hover:text-amber-600"
                    >
                      <Flag className="h-3.5 w-3.5" /><span>{t.community.report}</span>
                    </button>
                  </div>

                  {/* Comments */}
                  <div className="mt-4 space-y-2.5">
                    {post.comments.map((c) => (
                      <div key={c.id} className="rounded-md bg-[#F3F5F7] dark:bg-[#0B1420] px-3.5 py-2.5 text-xs">
                        <span className="font-semibold text-[#123B5D] dark:text-[#DFC48B]">{c.authorName}</span> · {c.createdAt}
                        <p className="mt-1 text-[#172B3A]/85 dark:text-[#F5F7FA]/85">{c.text}</p>
                      </div>
                    ))}
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        const text = (commentDrafts[post.id] ?? '').trim();
                        if (!text) return;
                        addCommentToPost(post.id, text);
                        setCommentDrafts((d) => ({ ...d, [post.id]: '' }));
                      }}
                      className="flex gap-2 pt-1"
                    >
                      <input
                        value={commentDrafts[post.id] ?? ''}
                        onChange={(e) => setCommentDrafts((d) => ({ ...d, [post.id]: e.target.value }))}
                        placeholder={t.community.addComment}
                        className="flex-1 rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-1.5 text-xs"
                      />
                      <button type="submit" className="rounded-md bg-[#123B5D] px-3 py-1.5 text-xs font-semibold text-white dark:bg-[#C8A45D] dark:text-[#0B1420]">
                        {t.community.postComment}
                      </button>
                    </form>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>

      {/* Direct Message Modal */}
      {dmTarget && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0B1420]/60 p-4 backdrop-blur-[2px]"
          onClick={() => setDmTarget(null)}
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleSendDm}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-xl border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#142235] p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-[#123B5D] dark:text-[#F5F7FA]">
                {locale === 'uz' ? 'Xabar yuborish (demo)' : locale === 'ru' ? 'Личное сообщение (демо)' : 'Message'} · {dmTarget}
              </h3>
              <button type="button" onClick={() => setDmTarget(null)} aria-label="Close" className="p-1 text-[#172B3A]/60 dark:text-white/60">
                <X className="h-4 w-4" />
              </button>
            </div>
            <textarea
              required
              autoFocus
              rows={4}
              value={dmText}
              onChange={(e) => setDmText(e.target.value)}
              placeholder={locale === 'uz' ? 'Savol yoki maslahat yozing...' : locale === 'ru' ? 'Напишите сообщение...' : 'Ask about their route, train tips, or guide recommendations...'}
              className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 text-sm"
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setDmTarget(null)} className="rounded-md border border-[#123B5D]/20 dark:border-white/20 px-4 py-2 text-sm">
                {t.common.cancel}
              </button>
              <button type="submit" className="rounded-md bg-[#123B5D] px-5 py-2 text-sm font-semibold text-white dark:bg-[#C8A45D] dark:text-[#0B1420]">
                {locale === 'uz' ? 'Yuborish' : locale === 'ru' ? 'Отправить' : 'Send'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
