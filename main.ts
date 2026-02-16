import { Select } from "@cliffy/prompt";
import { colors } from "@cliffy/ansi/colors";

type Flavour = "vanilla" | "chocolate" | "strawberry" | "bubblegum";
type Topping = "sprinkles" | "chocolate" | "both" | "none";
type Receptacle = "cone" | "cup";

const format = {
  vanilla: colors.bold.bgBrightBlue(" vanilla "),
  chocolate: colors.bold.bgBrightBlue(" chocolate "),
  strawberry: colors.bold.bgBrightBlue(" strawberry "),
  bubblegum: colors.bold.bgBrightBlue(" bubblegum "),
  sprinkles: colors.bold.bgBrightBlue(" sprinkles "),
  cone: colors.bold.bgBrightBlue(" cone "),
  cup: colors.bold.bgBrightBlue(" cup "),
  both: colors.bold.bgBrightBlue(" both "),
  none: colors.bold.bgBrightBlue(" none "),
};

let flavour: Flavour | undefined;
let topping: Topping | undefined;
let receptacle: Receptacle | undefined;

function outputIceCream(flavour: Flavour, topping: Topping, receptacle: Receptacle) {
  console.log(
    bold(
      `The machine dispenses a ${format[flavour]} ice-cream in a ${format[receptacle]} with ${format[topping]}`,
    ),
  );
  Deno.exit(0);
}

flavour = (await Select.prompt({
  message: "Pick a flavour",
  options: [
    { value: "vanilla", name: "Vanilla" },
    { value: "chocolate", name: "Chocolate" },
    { value: "strawberry", name: "Strawberry" },
    { value: "bubblegum", name: "Bubblegum" },
  ],
})) as Flavour;

if (flavour === "bubblegum") {
  topping = "none";
  receptacle = "cone";
  outputIceCream(flavour, topping, receptacle);
}

topping = (await Select.prompt({
  message: "Pick a topping",
  options: [
    { value: "sprinkles", name: "Sprinkles" },
    { value: "chocolate", name: "Chocolate" },
    { value: "both", name: "Both" },
    { value: "none", name: "None" },
  ],
})) as Topping;

if (topping === "both") {
  if (receptacle === "cone") {
    flavour = "vanilla";
  }
  topping = "both";
  receptacle = "cup";
  outputIceCream(flavour, topping, receptacle);
}

receptacle = (await Select.prompt({
  message: "Pick a receptacle",
  options: [
    { value: "cone", name: "Cone" },
    { value: "cup", name: "Cup" },
  ],
})) as Receptacle;

if (receptacle === "cup") {
  receptacle = "cone";
}

if (receptacle === "cone") {
  receptacle = "cup";
  outputIceCream(flavour, topping, receptacle);
}
