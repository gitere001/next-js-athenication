export default function ProfilePage({ params }: { params: { id: string } }) {
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-black text-white">ProfilePage {params.id}</div>
    )
}