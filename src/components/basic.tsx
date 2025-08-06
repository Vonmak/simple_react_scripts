type GreetingProps = {
    name: string;
    age: number;
};

export function Greeting({ name, age }: GreetingProps) {
    return (
        <div>
            Hello {name}, Since your {age}, you should shine.
        </div>
    );
}
