import { Head } from '@inertiajs/react';

export default function Welcome() {
    return (
        <>
            <Head title="Hello World" />
            <div className="flex items-center justify-center min-h-screen bg-gray-100 text-4xl font-bold text-gray-800">
                Hello World!
            </div>
        </>
    );
}