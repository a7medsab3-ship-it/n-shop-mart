import { BeatLoader } from 'react-spinners';

const Loader = ({ fullScreen = false }: { fullScreen?: boolean }) => {
    if (fullScreen) {
        return (
            <div className="fixed inset-0 bg-white/50 backdrop-blur-sm z-50 flex items-center justify-center">
                <BeatLoader color="#0aad0a" size={15} />
            </div>
        );
    }
    return (
        <div className="w-full flex justify-center py-8">
            <BeatLoader color="#0aad0a" size={12} />
        </div>
    );
};

export default Loader;
