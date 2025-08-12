// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { addDoc, collection, serverTimestamp } from "firebase/firestore";
// import { useFormik } from "formik";
// import { useState } from "react";
// import { toast } from "sonner";
// import * as Yup from "yup";
// import { db } from "../firebase";

// function AddStudent() {
//   const [loading, setLoading] = useState(false);
//   const initialValues = {
//     name: "",
//     email: "",
//     phone: "",
//   };
//   const addStudentSchema = Yup.object().shape({
//     name: Yup.string().required("Name is required"),
//     email: Yup.string().email("Invalid email").required("Email is required"),
//     phone: Yup.string()
//       .min(10, "Invalid Phone Number")
//       .required("Phone Number is Required"),
//   });
//   const formik = useFormik({
//     initialValues: initialValues,
//     validationSchema: addStudentSchema,
//     onSubmit: async (values) => {
//       setLoading(true);
//       try {
//         const collectionRef = collection(db, "add-student");
//         const data = {
//           name: values.name,
//           email: values.email,
//           phone: values.phone,
//           timestamp: serverTimestamp(),
//         };
//         const docRef = await addDoc(collectionRef, data);
//         if (docRef) {
//           formik.resetForm();
//           toast("Student record has been added!");
//         }
//       } catch (error) {
//         toast(error?.message);
//       } finally {
//         setLoading(false);
//       }
//     },
//   });
//   return (
//     <Dialog>
//       <form>
//         <DialogTrigger asChild>
//           <Button variant="outline">Add Student</Button>
//         </DialogTrigger>
//         <DialogContent className="sm:max-w-[425px]">
//           <DialogHeader>
//             <DialogTitle>Student Profile</DialogTitle>
//             <DialogDescription>
//               Please insert student details below
//             </DialogDescription>
//           </DialogHeader>
//           <div className="grid gap-4">
//             <div className="grid gap-3">
//               <Label htmlFor="name">Name</Label>
//               <Input
//                 id="name"
//                 name="name"
//                 value={formik.values.name}
//                 onChange={formik.handleChange}
//                 placeholder="Enter Your Name"
//               />
//             </div>
//             {formik.errors.name && formik.touched.name && (
//               <span className="text-red-500 text-[12px]">
//                 {formik.errors.name}
//               </span>
//             )}
//             <div className="grid gap-3">
//               <Label htmlFor="email">Email</Label>
//               <Input
//                 id="email"
//                 type="email"
//                 name="email"
//                 value={formik.values.email}
//                 onChange={formik.handleChange}
//                 placeholder="Enter your Email"
//               />
//             </div>
//             {formik.errors.email && formik.touched.email && (
//               <span className="text-red-500 text-[12px]">
//                 {formik.errors.email}
//               </span>
//             )}
//             <div className="grid gap-3">
//               <Label htmlFor="phone">Phone</Label>
//               <Input
//                 id="phone"
//                 name="phone"
//                 type="telephone"
//                 value={formik.values.phone}
//                 onChange={formik.handleChange}
//                 placeholder="Phone Number"
//               />
//             </div>
//             {formik.errors.phone && formik.touched.phone && (
//               <span className="text-red-500 text-[12px]">
//                 {formik.errors.phone}
//               </span>
//             )}
//           </div>
//           <DialogFooter>
//             <DialogClose asChild>
//               <Button variant="outline">Cancel</Button>
//             </DialogClose>
//             <Button
//               onClick={() => {
//                 formik.submitForm();
//               }}
//               disabled={loading}
//             >
//               {loading ? "Saving..." : "Save"}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </form>
//     </Dialog>
//   );
// }
// export default AddStudent;


// src/components/AddTask.jsx

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase"; 

import { useFormik } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import { toast } from "sonner";

function AddTask() {
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      taskName: "",
      description: "",
      deadline: "",
    },
    validationSchema: Yup.object({
      taskName: Yup.string().required("Task name is required"),
      description: Yup.string().required("Description is required"),
      deadline: Yup.date()
        .min(new Date(), "Deadline must be today or in the future")
        .required("Deadline is required"),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      try {
        await addDoc(collection(db, "add-task"), {
          ...values,
          status: "Pending",
          timestamp: serverTimestamp(),
        });

        formik.resetForm();
        toast("Task has been added!");
      } catch (error) {
        toast(error?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Add Task</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Task</DialogTitle>
          <DialogDescription>Enter task details below</DialogDescription>
        </DialogHeader>

        <form onSubmit={formik.handleSubmit} className="grid gap-4">
          <div className="grid gap-3">
            <Label htmlFor="taskName">Task Name</Label>
            <Input
              id="taskName"
              name="taskName"
              value={formik.values.taskName}
              onChange={formik.handleChange}
              placeholder="Enter Task Name"
            />
            {formik.touched.taskName && formik.errors.taskName && (
              <span className="text-red-500 text-[12px]">
                {formik.errors.taskName}
              </span>
            )}
          </div>

          <div className="grid gap-3">
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              name="description"
              value={formik.values.description}
              onChange={formik.handleChange}
              placeholder="Enter Description"
            />
            {formik.touched.description && formik.errors.description && (
              <span className="text-red-500 text-[12px]">
                {formik.errors.description}
              </span>
            )}
          </div>

          <div className="grid gap-3">
            <Label htmlFor="deadline">Deadline</Label>
            <Input
              id="deadline"
              name="deadline"
              type="date"
              value={formik.values.deadline}
              onChange={formik.handleChange}
            />
            {formik.touched.deadline && formik.errors.deadline && (
              <span className="text-red-500 text-[12px]">
                {formik.errors.deadline}
              </span>
            )}
          </div>

          <DialogFooter className="mt-4">
            <DialogClose asChild>
              <Button
                type="button"
                variant="outline"
                onClick={() => formik.resetForm()}
              >
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default AddTask;
