function Spinner() {
  return (
    <div className="flex justify-center items-center mt-20">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-green-400 border-b-4 border-gray-700"></div>
      <span className="ml-4 text-white">Scanning Blockchain...</span>
    </div>
  );
}

export { Spinner };
export default Spinner;