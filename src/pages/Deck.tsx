const deckUrl = import.meta.env.VITE_TROOPOD_DECK_URL || 'http://127.0.0.1:4174/deck';

const Deck = () => {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <iframe
        src={deckUrl}
        title="Troopod Deck"
        className="h-screen w-full border-0"
        allow="fullscreen"
      />
    </main>
  );
};

export default Deck;
