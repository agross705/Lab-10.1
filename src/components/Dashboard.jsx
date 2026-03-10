export default function Dashboard({history, setHistory}) {

    return (
    <>
        <div>
        {history && history.map((ele) => ele + ", ")} {/* displays count history */}
        </div>
    </>
    );
}