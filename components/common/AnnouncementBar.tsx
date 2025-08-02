'use client'

interface AnnouncementBarProps {}

const AnnouncementBar: React.FC<AnnouncementBarProps> = () => {
  return (
    <div className="bg-black text-white text-center py-2">
      <p className="text-sm uppercase tracking-wide">
        Free shipping on orders over $100
      </p>
    </div>
  )
}

export default AnnouncementBar
