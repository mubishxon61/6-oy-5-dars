import {PuffLoader} from "react-spinners"

function Loading() {
  return (
    <div className="w-full h-screen flex items-center justify-center">
      <PuffLoader color="#5ca5a5" />
    </div>

  )
}

export default Loading