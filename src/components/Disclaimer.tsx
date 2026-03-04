import { DISCLAIMER } from '../constants';

export default function Disclaimer() {
    return (
        <div className="w-full px-5 py-4 text-center">
            <p className="text-[9px] text-zinc-800 leading-relaxed">
                ⚠️ {DISCLAIMER}
            </p>
        </div>
    );
}
