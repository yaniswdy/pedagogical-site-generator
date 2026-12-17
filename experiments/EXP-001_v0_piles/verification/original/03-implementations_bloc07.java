
import java.util.ArrayDeque;
import java.util.Deque;

public class ExemplePile {
    public static void main(String[] args) {
        Deque<Integer> pile = new ArrayDeque<>();
        pile.push(3);                       // empiler
        pile.push(7);
        System.out.println(pile.peek());    // sommet : 7
        System.out.println(pile.pop());     // dépiler : 7
        System.out.println(pile.isEmpty()); // false
    }
}
