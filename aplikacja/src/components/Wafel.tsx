import { t, tPick } from '../i18n'

export type Mood = 'happy' | 'cheer' | 'sad' | 'think' | 'wave' | 'sleep' | 'wait'


/** Wafel – maskotka Guliwera 4 i Akademii: owczarek australijski z bandaną G4 (grafiki: brand/wafel-g4). */
export function Wafel({ mood = 'happy', size = 120, className = '' }: { mood?: Mood; size?: number; className?: string }) {
  return (
    <div className={`wafel wafel-${mood} ${className}`} style={{ width: size, height: size }}>
      <img
        src={`${import.meta.env.BASE_URL}wafel/${mood}.webp`}
        alt={t(`wafel.${mood}`)}
        width={size}
        height={size}
        style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block', borderRadius: '18%' }}
        draggable={false}
      />
    </div>
  )
}

export function Speech({ mood = 'happy', text, size = 84 }: { mood?: Mood; text: string; size?: number }) {
  return (
    <div className="speech">
      <Wafel mood={mood} size={size} />
      <div className="bubble">{text}</div>
    </div>
  )
}

export const praise = () => tPick('wafel.praise')
export const oops = () => tPick('wafel.oops')
