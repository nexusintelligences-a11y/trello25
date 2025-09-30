import { List, Card as CardType } from '@/types/kanban';
import { KanbanCard } from './KanbanCard';
import { Button } from './ui/button';
import { Plus, MoreHorizontal } from 'lucide-react';

interface KanbanListProps {
  list: List;
  onCardClick: (card: CardType) => void;
}

export const KanbanList = ({ list, onCardClick }: KanbanListProps) => {
  return (
    <div className="min-w-[280px] bg-list rounded-xl p-3 flex flex-col max-h-full">
      <div className="flex items-center justify-between mb-3 px-1">
        <h3 className="font-semibold text-sm text-foreground">{list.title}</h3>
        <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-card-hover">
          <MoreHorizontal className="w-4 h-4" />
        </Button>
      </div>

      <div className="flex flex-col gap-2 overflow-y-auto flex-1 pr-1">
        {list.cards.map((card) => (
          <KanbanCard key={card.id} card={card} onClick={() => onCardClick(card)} />
        ))}
      </div>

      <Button
        variant="ghost"
        className="mt-2 justify-start text-muted-foreground hover:bg-card-hover hover:text-foreground w-full"
        size="sm"
      >
        <Plus className="w-4 h-4 mr-1" />
        Adicionar um cartão
      </Button>
    </div>
  );
};
