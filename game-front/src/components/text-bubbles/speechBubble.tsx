import React from 'react'
import './speechBubble.css'

const SpeechBubble = ({ children }: { children: React.ReactNode }) => {
    return <div className="bubble bubble-bottom-left">
        {children}
    </div>
}

export default SpeechBubble;