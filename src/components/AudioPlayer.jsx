

function AudioPlayer() {
    return (
        <>
            <audio controls>
                <source src="so.ogg" type="audio/ogg" />
                <source src="so.mp3" type="audio/mpeg" />
                El teu navegador no suporta àudio.
            </audio>
        </>
    )
}

export default AudioPlayer;