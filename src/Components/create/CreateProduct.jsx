
// import React, { useState } from 'react';
// import { Calibers } from '../../constants/Caliber';
// const CreateProduct = () => {
// const [productData, setProductData] = useState({
//         productName: '',
//         modelCode: '',
//         description:'',
//         caliber: '',
//         status: '',
//         mission: '',
//         createdAt: ''
//     });

//     const [specifications, setSpecifications] = useState([{ label: '', value: '' }]);
//     const [imagesMetaData, setImagesMetaData] = useState([{ label: '', type: '' }]);
//     const [imageFiles, setImageFiles] = useState([]);

    
//     const handleProductDataChange = (e) => {
//         setProductData({ ...productData, [e.target.name]: e.target.value });
//     };

//     const handleSpecificationChange = (index, e) => {
//         const newSpecs = [...specifications];
//         newSpecs[index][e.target.name] = e.target.value;
//         setSpecifications(newSpecs);
//     };

//     const addSpecification = () => setSpecifications([...specifications, { label: '', value: '' }]);
//     const removeSpecification = (index) => setSpecifications(specifications.filter((_, i) => i !== index));

//     const handleImageMetaChange = (index, e) => {
//         const newMeta = [...imagesMetaData];
//         newMeta[index][e.target.name] = e.target.value;
//         setImagesMetaData(newMeta);
//     };

//     const addImageMeta = () => setImagesMetaData([...imagesMetaData, { label: '', type: '' }]);
//     const removeImageMeta = (index) => setImagesMetaData(imagesMetaData.filter((_, i) => i !== index));

   
//     const handleImageFileChange = (index, e) => {
//     const file = e.target.files[0];
//     const updatedMeta = [...imagesMetaData];
//     updatedMeta[index].file = file;
//     setImagesMetaData(updatedMeta);
// };

// const handleSubmit = async (e) => {
//     e.preventDefault();

//     const formData = new FormData();
//     formData.append('productData', JSON.stringify(productData));
//     formData.append('specifications', JSON.stringify(specifications));

//     const metaDataWithoutFiles = imagesMetaData.map(({ label, type }) => ({ label, type }));
//     formData.append('imagesMetaData', JSON.stringify(metaDataWithoutFiles));

//     imagesMetaData.forEach((meta, index) => {
//         if (meta.file) {
//             formData.append(`imageFiles`, meta.file); 
//         }
//     });

//     try {
//         const response = await fetch('http://localhost:8080/products', {
//             method: 'POST',
//             body: formData
//         });

//         const result = await response.json();

//         if (response.ok) {
//             alert(result.message);
//         } else {
//             alert('Failed to create product');
//         }
//     } catch (error) {
//         console.error('Error:', error);
//         alert('An error occurred');
//     }
// };

//     return (
//         <div>
//                 <div className="min-vh-100 d-flex flex-column nammo-background">

//          <div className="container my-5">
//       <div className="">
//         <h2 className="text-center mb-4">Create Product</h2>
//         <form onSubmit={handleSubmit}>
//           <div className="row mb-3">
//             <label className="col-sm-3 col-form-label">Product Name:</label>
//             <div className="col-sm-9">
//               <input type="text" name="productName" className="form-control" value={productData.productName} onChange={handleProductDataChange} required />
//             </div>
//           </div>

//           <div className="row mb-3">
//             <label className="col-sm-3 col-form-label">Model Code:</label>
//             <div className="col-sm-9">
//               <input type="text" name="modelCode" className="form-control" value={productData.modelCode} onChange={handleProductDataChange} required />
//             </div>
//           </div>

        
//           <div className="row mb-3">
//   <label className="col-sm-3 col-form-label">Caliber:</label>
//   <div className="col-sm-9">
//     <select
//       name="caliber"
//       className="form-select"
//       value={productData.caliber}
//       onChange={handleProductDataChange}
//       required
//     >
//        <option value="">Select Caliber</option>
//       {Calibers.map((caliber, index) => (
//         <option key={index} value={caliber.replace(/\s+/g, "_")}>
//   {caliber}
// </option>

         
//       ))}
//     </select>
//   </div>
// </div>


//           <div className="row mb-3">
//             <label className="col-sm-3 col-form-label">Status:</label>
//             <div className="col-sm-9">
//               <input type="text" name="status" className="form-control" value={productData.status} onChange={handleProductDataChange} required />
//             </div>
//           </div>

//           <div className="row mb-3">
//             <label className="col-sm-3 col-form-label">Mission:</label>
//             <div className="col-sm-9">
//               <input type="text" name="mission" className="form-control" value={productData.mission} onChange={handleProductDataChange} required />
//             </div>
//           </div>

//            <div className="row mb-3">
//             <label className="col-sm-3 col-form-label">description:</label>
//             <div className="col-sm-9">
//               <input type="text" name="description" className="form-control" value={productData.description} onChange={handleProductDataChange} required />
//             </div>
//           </div>

//           <div className="row mb-4">
//             <label className="col-sm-3 col-form-label">Created At:</label>
//             <div className="col-sm-9">
//               <input type="date" name="createdAt" className="form-control" value={productData.createdAt} onChange={handleProductDataChange} required />
//             </div>
//           </div>

//           <h5 className="mt-4 mb-3">Specifications</h5>
//           {specifications.map((spec, index) => (
//             <div className="row mb-2 align-items-center" key={index}>
//               <div className="col-sm-5">
//                 <input type="text" name="label" className="form-control" placeholder="Label" value={spec.label} onChange={(e) => handleSpecificationChange(index, e)} required />
//               </div>
//               <div className="col-sm-5">
//                 <input type="text" name="value" className="form-control" placeholder="Value" value={spec.value} onChange={(e) => handleSpecificationChange(index, e)} required />
//               </div>
//               <div className="col-sm-2">
//                 <button type="button" className="btn btn" onClick={() => removeSpecification(index)}> <i className="bi bi-trash"></i>
// </button>

//               </div>
//             </div>
//           ))}
//           <div className="mb-4">
// <button type="button" className="btn btn-success" onClick={addSpecification}>Add Specification
//   </button>
//             </div>

//           {/* Images Metadata */}
//           <h5 className="mt-4 mb-3">Images Metadata</h5>
          
//           {imagesMetaData.map((meta, index) => (
//   <div className="row mb-2 align-items-center" key={index}>
//     <div className="col-sm-3">
//       <input
//         type="text"
//         name="label"
//         className="form-control"
//         placeholder="Label"
//         value={meta.label}
//         onChange={(e) => handleImageMetaChange(index, e)}
//         required
//       />
//     </div>
//     <div className="col-sm-3">
//       <input
//         type="text"
//         name="type"
//         className="form-control"
//         placeholder="Type (e.g., png)"
//         value={meta.type}
//         onChange={(e) => handleImageMetaChange(index, e)}
//         required
//       />
//     </div>
//     <div className="col-sm-4">
//       <input
//         type="file"
//         className="form-control"
//         onChange={(e) => handleImageFileChange(index, e)}
//         required
//       />
//     </div>
//     <div className="col-sm-2">
//       <button type="button" className="btn btn" onClick={() => removeImageMeta(index)}>
//         <i className="bi bi-trash"></i>
//       </button>
//     </div>
//   </div>
// ))}

// <div className="mb-4">
//   <button type="button" className="btn btn-success" onClick={addImageMeta}>
//     Add Image Metadata
//   </button>
// </div>

//           <div className="d-flex justify-content-center">
//   <button type="submit" className="btn btn-primary w-15">Submit</button>
// </div>
//         </form>
//       </div>
// </div>
//         </div>
//         </div>
//     );
// };
// export default CreateProduct;