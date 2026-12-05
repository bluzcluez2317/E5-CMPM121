import { type Controller } from "./controllers.ts";
import { type Direction, type Position } from "../core/mod.ts";

function directionHelper(from: Position, to: Position): Direction | undefined {
  const xDistance = to.x - from.x;
  const yDistance = to.y - from.y;

  if (xDistance === 1 && yDistance === 0) {
    return "right";
  } else if (xDistance === -1 && yDistance === 0) {
    return "left";
  } else if (xDistance === 0 && yDistance === 1) {
    return "down";
  } else if (xDistance === 0 && yDistance === -1) {
    return "up";
  } else {
    return undefined;
  }
}

export const clickToMove: Controller = {
  label: "Click a neighboring tile",
  attach(session, board) {
    const stop = board.onTileClick((at) => {
      const player = session.getState().puzzle.player;
      const direction = directionHelper(player, at);
      if (direction) {
        session.dispatch({ kind: "move", direction });
      }
    });
    return stop;
  },
};
