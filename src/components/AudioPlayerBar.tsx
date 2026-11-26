import React, { useEffect, useState } from 'react';
import { Volume2, Square, FileText } from 'lucide-react';
import { isSpeechSupported, speakEnglish, stopSpeaking } from '../utils/speech';

interface AudioPlayerBarProps {
  script: string;
  label?: string;
  allowTranscript?: boolean;
}

export const AudioPlayerBar: React.FC<AudioPlayerBarProps> = ({
  script,
  label = 'Nghe bài đọc tiếng Anh',
  allowTranscript = false,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<0.78 | 0.96>(0.96);
  const [showTranscript, setShowTranscript] = useState(false);
  const supported = isSpeechSupported();

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, [script]);

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopSpeaking();
      setIsPlaying(false);
      return;
    }

    speakEnglish(script, {
      rate: speed,
      onStart: () => setIsPlaying(true),
      onEnd: () => setIsPlaying(false),
      onError: () => setIsPlaying(false),
    });
  };

  const handleSpeedChange = (nextRate: 0.78 | 0.96) => {
    setSpeed(nextRate);
    if (isPlaying) {
      speakEnglish(script, {
        rate: nextRate,
        onStart: () => setIsPlaying(true),
        onEnd: () => setIsPlaying(false),
        onError: () => setIsPlaying(false),
      });
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleTogglePlay}
            disabled={!supported}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:bg-slate-300 whitespace-nowrap shrink-0"
          >
            {isPlaying ? <Square className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            <span>{isPlaying ? 'Dừng phát' : 'Phát âm thanh'}</span>
          </button>

          <div>
            <p className="text-sm font-semibold text-slate-900">{label}</p>
            <p className="text-xs text-slate-500">
              {supported
                ? isPlaying
                  ? 'Đang đọc phát âm chuẩn tiếng Anh...'
                  : 'Nhấn để nghe lại bao nhiêu lần tùy thích'
                : 'Trình duyệt không hỗ trợ đọc giọng nói, vui lòng xem lời thoại bên dưới'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg border border-slate-200 bg-white p-0.5">
            <button
              type="button"
              onClick={() => handleSpeedChange(0.78)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                speed === 0.78
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Chậm 0.8x
            </button>
            <button
              type="button"
              onClick={() => handleSpeedChange(0.96)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                speed === 0.96
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Chuẩn 1.0x
            </button>
          </div>

          {(allowTranscript || !supported) && (
            <button
              type="button"
              onClick={() => setShowTranscript((prev) => !prev)}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>{showTranscript ? 'Ẩn lời thoại' : 'Xem lời thoại'}</span>
            </button>
          )}
        </div>
      </div>

      {(showTranscript || !supported) && (
        <div className="mt-3 rounded-lg border border-slate-200 bg-white p-3.5 text-sm leading-relaxed text-slate-700">
          <p className="mb-1 text-xs font-semibold text-slate-500">Nội dung bài nghe (Transcript)</p>
          <p>{script}</p>
        </div>
      )}
    </div>
  );
};
