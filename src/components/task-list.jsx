// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import {
//   collection,
//   deleteDoc,
//   doc,
//   onSnapshot,
//   query,
// } from "firebase/firestore";
// import { db } from "../firebase";
// import { useEffect, useState } from "react";
// import { Trash } from "lucide-react";
// import { toast } from "sonner";

// function TaskList() {
//   const [tasks, setTasks] = useState([]);

//   const init = async () => {
//     const collectionRef = collection(db, "add-task"); // change collection name if needed
//     const q = query(collectionRef);
//     const unsubscribe = onSnapshot(q, (querySnapshot) => {
//       const data = [];
//       querySnapshot.forEach((doc) => {
//         const combinedDataWithId = { ...doc.data(), id: doc?.id };
//         data.push(combinedDataWithId);
//       });
//       setTasks(data);
//     });
//     return unsubscribe;
//   };

//   const deleteTask = async (id) => {
//     try {
//       const documentRef = doc(db, "add-task", id);
//       await deleteDoc(documentRef);
//       toast("Task has been deleted");
//     } catch (error) {
//       toast(error?.message);
//     }
//   };

//   useEffect(() => {
//     init();
//   }, []);

//   return (
//     <Table>
//       <TableHeader>
//         <TableRow>
//           <TableHead>Task Name</TableHead>
//           <TableHead>Description</TableHead>
//           <TableHead>Deadline</TableHead>
//           <TableHead>Status</TableHead>
//           <TableHead>Action</TableHead>
//         </TableRow>
//       </TableHeader>
//       <TableBody>
//         {tasks.map((task) => (
//           <TableRow key={task.id}>
//             <TableCell>{task.taskName}</TableCell>
//             <TableCell>{task.description}</TableCell>
//             <TableCell>{task.deadline}</TableCell>
//             <TableCell>{task.status}</TableCell>
//             <TableCell>
//               <Trash
//                 size={16}
//                 onClick={() => deleteTask(task.id)}
//                 className="cursor-pointer"
//               />
//             </TableCell>
//           </TableRow>
//         ))}
//       </TableBody>
//     </Table>
//   );
// }

// export default TaskList;


// src/components/TaskList.jsx

// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import {
//   collection,
//   deleteDoc,
//   doc,
//   onSnapshot,
//   query,
// } from "firebase/firestore";
// import { db } from "../firebase";
// import { useEffect, useState } from "react";
// import { Trash } from "lucide-react";
// import { toast } from "sonner";

// function TaskList() {
//   const [tasks, setTasks] = useState([]);

//   useEffect(() => {
//     const collectionRef = collection(db, "add-task");
//     const q = query(collectionRef);

//     const unsubscribe = onSnapshot(q, (querySnapshot) => {
//       const data = [];
//       querySnapshot.forEach((doc) => {
//         data.push({ ...doc.data(), id: doc.id });
//       });
//       setTasks(data);
//       console.log("Fetched tasks:", data); // 🧪 Debug
//     });

//     return () => unsubscribe(); // ✅ Clean up on unmount
//   }, []);

//   const deleteTask = async (id) => {
//     try {
//       await deleteDoc(doc(db, "add-task", id));
//       toast("Task deleted successfully");
//     } catch (error) {
//       toast(error?.message || "Delete failed");
//     }
//   };

//   return (
//     <Table>
//       <TableHeader>
//         <TableRow>
//           <TableHead>Task Name</TableHead>
//           <TableHead>Description</TableHead>
//           <TableHead>Deadline</TableHead>
//           <TableHead>Status</TableHead>
//           <TableHead>Action</TableHead>
//         </TableRow>
//       </TableHeader>
//       <TableBody>
//         {tasks.length === 0 ? (
//           <TableRow>
//             <TableCell colSpan={5} className="text-center">
//               No tasks found.
//             </TableCell>
//           </TableRow>
//         ) : (
//           tasks.map((task) => (
//             <TableRow key={task.id}>
//               <TableCell>{task.taskName}</TableCell>
//               <TableCell>{task.description}</TableCell>
//               <TableCell>{task.deadline}</TableCell>
//               <TableCell>{task.status}</TableCell>
//               <TableCell>
//                 <Trash
//                   size={16}
//                   className="cursor-pointer"
//                   onClick={() => deleteTask(task.id)}
//                 />
//               </TableCell>
//             </TableRow>
//           ))
//         )}
//       </TableBody>
//     </Table>
//   );
// }

// export default TaskList;







// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import {
//   collection,
//   deleteDoc,
//   doc,
//   onSnapshot,
//   query,
// } from "firebase/firestore";
// import { db } from "../firebase";
// import { useEffect, useState } from "react";
// import { Trash } from "lucide-react";
// import { toast } from "sonner";

// function TaskList() {
//   const [tasks, setTasks] = useState(() => {
//     const cached = localStorage.getItem("task-data");
//     return cached ? JSON.parse(cached) : [];
//   });

//   useEffect(() => {
//     const collectionRef = collection(db, "add-task");
//     const q = query(collectionRef);

//     const unsubscribe = onSnapshot(
//       q,
//       (querySnapshot) => {
//         const data = [];
//         querySnapshot.forEach((doc) => {
//           data.push({ ...doc.data(), id: doc.id });
//         });

//         // ✅ If data is not empty, update state and cache
//         if (data.length > 0) {
//           setTasks(data);
//           localStorage.setItem("task-data", JSON.stringify(data));
//         } else {
//           console.warn("Snapshot returned empty data. Ignoring update.");
//           // ❌ Do not clear UI if snapshot is empty
//         }
//       },
//       (error) => {
//         console.error("Snapshot error:", error);
//       }
//     );

//     return () => unsubscribe();
//   }, []);

//   const deleteTask = async (id) => {
//     try {
//       await deleteDoc(doc(db, "add-task", id));
//       toast("Task deleted successfully");

//       // ✅ Also update localStorage manually on delete
//       const updated = tasks.filter((task) => task.id !== id);
//       setTasks(updated);
//       localStorage.setItem("task-data", JSON.stringify(updated));
//     } catch (error) {
//       toast(error?.message || "Delete failed");
//     }
//   };

//   return (
//     <Table>
//       <TableHeader>
//         <TableRow>
//           <TableHead>Task Name</TableHead>
//           <TableHead>Description</TableHead>
//           <TableHead>Deadline</TableHead>
//           <TableHead>Status</TableHead>
//           <TableHead>Action</TableHead>
//         </TableRow>
//       </TableHeader>
//       <TableBody>
//         {tasks.length === 0 ? (
//           <TableRow>
//             <TableCell colSpan={5} className="text-center">
//               No tasks found.
//             </TableCell>
//           </TableRow>
//         ) : (
//           tasks.map((task) => (
//             <TableRow key={task.id}>
//               <TableCell>{task.taskName}</TableCell>
//               <TableCell>{task.description}</TableCell>
//               <TableCell>{task.deadline}</TableCell>
//               <TableCell>{task.status}</TableCell>
//               <TableCell>
//                 <Trash
//                   size={16}
//                   className="cursor-pointer"
//                   onClick={() => deleteTask(task.id)}
//                 />
//               </TableCell>
//             </TableRow>
//           ))
//         )}
//       </TableBody>
//     </Table>
//   );
// }

// export default TaskList;


// src/components/TaskList.jsx

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
} from "firebase/firestore";
import { db } from "../firebase";
import { useEffect, useState } from "react";
import { Trash, Pencil } from "lucide-react";
import { toast } from "sonner";
import dayjs from "dayjs";

function TaskList() {
  const [tasks, setTasks] = useState(() => {
    const cached = localStorage.getItem("task-data");
    return cached ? JSON.parse(cached) : [];
  });

  useEffect(() => {
    const collectionRef = collection(db, "add-task");
    const q = query(collectionRef);

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
      if (data.length > 0) {
        setTasks(data);
        localStorage.setItem("task-data", JSON.stringify(data));
      }
    });

    return () => unsubscribe();
  }, []);

  const deleteTask = async (id) => {
    try {
      await deleteDoc(doc(db, "add-task", id));
      toast("Task deleted");
      const updated = tasks.filter((t) => t.id !== id);
      setTasks(updated);
      localStorage.setItem("task-data", JSON.stringify(updated));
    } catch {
      toast("Error deleting task");
    }
  };

  const getStatus = (deadline) => {
    const today = dayjs().startOf("day");
    return dayjs(deadline).isBefore(today) ? "Expired" : "Pending";
  };

  return (
    <div className="overflow-x-auto w-full">
      <Table className="min-w-full table-auto">
        <TableHeader>
          <TableRow>
            <TableHead>Task Name</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Deadline</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center py-4">
                No tasks found.
              </TableCell>
            </TableRow>
          ) : (
            tasks.map((task) => (
              <TableRow key={task.id} className="align-top">
                <TableCell>{task.taskName}</TableCell>
                <TableCell>{task.description}</TableCell>
                <TableCell>{task.deadline}</TableCell>
                <TableCell>
                  <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${
                      getStatus(task.deadline) === "Expired"
                        ? "bg-red-200 text-red-800"
                        : "bg-yellow-200 text-yellow-800"
                    }`}
                  >
                    {getStatus(task.deadline)}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-2">
                    <Pencil
                      size={16}
                      className="cursor-pointer text-blue-600"
                      onClick={() => toast("Edit feature coming soon")}
                    />
                    <Trash
                      size={16}
                      className="cursor-pointer text-red-600"
                      onClick={() => deleteTask(task.id)}
                    />
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}

export default TaskList;
