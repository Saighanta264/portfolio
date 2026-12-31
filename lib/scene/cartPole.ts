import network from "./policy.json";

/**
 * CartPole with the same constants and step rate as Gymnasium's CartPole-v1,
 * steered by a policy trained with github.com/Saighanta264/rl-policy-gradients.
 */

/** Cart position, cart speed, pole angle, pole speed. */
export type State = [number, number, number, number];

export const STEP = 0.02;
const GRAVITY = 9.8;
const POLE_MASS = 0.1;
const TOTAL_MASS = 1.1;
const HALF_POLE = 0.5;
const FORCE = 10;
const TRACK_LIMIT = 2.4;
const FALL_ANGLE = 0.75;
const PUSH = 1.9;

/** Runs the small neural network: 4 inputs, two hidden layers, 2 outputs. */
function choose(state: State): 1 | -1 {
  let values: number[] = state;
  network.forEach(({ w, b }, layer) => {
    values = w.map((row, i) => row.reduce((sum, weight, j) => sum + weight * values[j], b[i]));
    if (layer < network.length - 1) values = values.map(Math.tanh);
  });
  return values[1] > values[0] ? 1 : -1;
}

export class CartPole {
  state: State = [0, 0, 0, 0];
  upright = 0;
  survived = 0;
  private alive = true;
  private downFor = 0;
  private recovering = 0;
  private nextKnock = 2.5;

  constructor(private say: (text: string) => void) {
    this.reset();
  }

  private reset() {
    this.state = [0, 0, (Math.random() - 0.5) * 0.08, 0];
    this.alive = true;
    this.downFor = this.upright = this.survived = this.recovering = 0;
  }

  push(direction: 1 | -1) {
    if (!this.alive) return;
    this.state[3] += direction * PUSH;
    this.recovering = 1.6;
    this.say(direction > 0 ? "Pushed right." : "Pushed left.");
  }

  step() {
    let [x, speed, angle, spin] = this.state;

    // A small random knock every few seconds keeps it honest.
    if (this.alive && (this.nextKnock -= STEP) <= 0) {
      spin += (0.5 + Math.random() * 0.7) * (Math.random() < 0.5 ? -1 : 1);
      this.nextKnock = 3 + Math.random() * 3;
    }

    const force = this.alive ? choose(this.state) * FORCE : 0;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const pull = (force + POLE_MASS * HALF_POLE * spin * spin * sin) / TOTAL_MASS;
    const spinRate =
      (GRAVITY * sin - cos * pull) / (HALF_POLE * (4 / 3 - (POLE_MASS * cos * cos) / TOTAL_MASS));
    const speedRate = pull - (POLE_MASS * HALF_POLE * spinRate * cos) / TOTAL_MASS;

    x += STEP * speed;
    speed = this.alive ? speed + STEP * speedRate : speed * 0.9;
    angle += STEP * spin;
    spin += STEP * spinRate;

    // Bounce a little when the lamp hits the floor.
    if (!this.alive && Math.abs(angle) > 1.62) {
      angle = Math.sign(angle) * 1.62;
      spin *= -0.25;
    }
    this.state = [x, speed, angle, spin];

    if (!this.alive) {
      this.downFor += STEP;
      if (this.downFor > 2.2) {
        this.reset();
        this.say("Balancing again.");
      }
      return;
    }

    this.upright += STEP;
    if (this.recovering > 0 && (this.recovering -= STEP) <= 0) {
      this.survived += 1;
      this.say(this.survived === 1 ? "Saved it. Push again." : "Saved it again.");
    }
    if (Math.abs(x) > TRACK_LIMIT || Math.abs(angle) > FALL_ANGLE) {
      this.alive = false;
      this.say(
        Math.abs(x) > TRACK_LIMIT ? "It ran out of track. Starting over." : "You got it. Starting over.",
      );
    }
  }
}
