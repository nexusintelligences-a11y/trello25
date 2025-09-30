import { useState } from 'react';
import { Board as BoardType, Card as CardType } from '@/types/kanban';
import { KanbanList } from './KanbanList';
import { CardDetailModal } from './CardDetailModal';
import { Button } from './ui/button';
import { Plus } from 'lucide-react';

interface BoardProps {
  board: BoardType;
  onUpdateBoard: (board: BoardType) => void;
}

export const Board = ({ board, onUpdateBoard }: BoardProps) => {
  const [selectedCard, setSelectedCard] = useState<{ card: CardType; listId: string } | null>(null);

  const handleCardClick = (card: CardType, listId: string) => {
    setSelectedCard({ card, listId });
  };

  const handleUpdateCard = (updatedCard: CardType) => {
    if (!selectedCard) return;

    const updatedBoard = {
      ...board,
      lists: board.lists.map((list) =>
        list.id === selectedCard.listId
          ? {
              ...list,
              cards: list.cards.map((card) =>
                card.id === updatedCard.id ? updatedCard : card
              ),
            }
          : list
      ),
    };

    onUpdateBoard(updatedBoard);
    setSelectedCard({ card: updatedCard, listId: selectedCard.listId });
  };

  const handleDeleteCard = (cardId: string) => {
    if (!selectedCard) return;

    const updatedBoard = {
      ...board,
      lists: board.lists.map((list) =>
        list.id === selectedCard.listId
          ? {
              ...list,
              cards: list.cards.filter((card) => card.id !== cardId),
            }
          : list
      ),
    };

    onUpdateBoard(updatedBoard);
    setSelectedCard(null);
  };

  return (
    <>
      <div className="flex-1 overflow-x-auto bg-board p-6">
        <div className="flex gap-4 min-w-max">
          {board.lists.map((list) => (
            <KanbanList
              key={list.id}
              list={list}
              onCardClick={(card) => handleCardClick(card, list.id)}
            />
          ))}
          <Button
            variant="ghost"
            className="min-w-[280px] h-auto justify-start bg-list/50 hover:bg-list border-2 border-dashed border-border/50 text-muted-foreground hover:text-foreground"
          >
            <Plus className="w-4 h-4 mr-2" />
            Adicionar outra lista
          </Button>
        </div>
      </div>

      {selectedCard && (
        <CardDetailModal
          card={selectedCard.card}
          onClose={() => setSelectedCard(null)}
          onUpdate={handleUpdateCard}
          onDelete={handleDeleteCard}
        />
      )}
    </>
  );
};
