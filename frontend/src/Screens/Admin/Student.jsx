import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { MdOutlineDelete, MdEdit } from "react-icons/md";
import { IoMdAdd, IoMdClose } from "react-icons/io";
import Heading from "../../components/Heading";
import DeleteConfirm from "../../components/DeleteConfirm";
import axiosWrapper from "../../utils/AxiosWrapper";
import CustomButton from "../../components/CustomButton";
import NoData from "../../components/NoData";
import { CgDanger } from "react-icons/cg";
import FormField from "../../components/UI/FormField";
import Modal from "../../components/UI/Modal";
import { DataTable, TableDataCell, TableRow } from "../../components/UI/Table";
import styled from 'styled-components';

const Container = styled.div`
  width: 100%;
  margin: 0 auto;
  margin-top: 2.5rem;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  flex-direction: column;
  margin-bottom: 2.5rem;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

const SearchContainer = styled.div`
  margin: 1.5rem 0;
  margin: 0 auto;
  width: 100%;
`;

const SearchForm = styled.form`
  display: flex;
  align-items: flex-start;
`;

const SearchGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  width: 90%;
  margin: 0 auto;
`;

const SearchButtonContainer = styled.div`
  margin-top: 1.5rem;
  display: flex;
  justify-content: center;
  width: 10%;
  margin: 0 auto;
`;

const NoSearchMessage = styled.div`
  text-align: center;
  margin-top: 2rem;
  color: #6b7280;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 2.5rem 0;
  background: white;
  padding: 2.5rem;
  border-radius: 0.5rem;
  margin: 0 auto;
  width: 40%;
  
  .dark & {
    background: #1f2937;
    color: #9ca3af;
  }
`;

const NoSearchImage = styled.img`
  width: 16rem;
  height: 16rem;
  margin-bottom: 1rem;
`;

const ResultsContainer = styled.div`
  margin-top: 2rem;
`;

const ResultsTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #1f2937;
  
  .dark & {
    color: #f3f4f6;
  }
`;

const WarningContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  width: 100%;
  margin-top: 6rem;
`;

const WarningText = styled.p`
  text-align: center;
  font-size: 1.125rem;
  color: #1f2937;
  
  .dark & {
    color: #f3f4f6;
  }
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
`;

const Student = () => {
  const [searchParams, setSearchParams] = useState({
    enrollmentNo: "",
    name: "",
    semester: "",
    branch: "",
  });
  const [students, setStudents] = useState([]);
  const [branches, setBranches] = useState([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [file, setFile] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const userToken = localStorage.getItem("userToken");

  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    phone: "",
    semester: "",
    branchId: "",
    gender: "",
    dob: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    country: "",
    profile: "",
    status: "active",
    bloodGroup: "",
    password: "student123", // Default password
    emergencyContact: {
      name: "",
      relationship: "",
      phone: "",
    },
  });

  useEffect(() => {
    getBranchHandler();
  }, []);

  const getBranchHandler = async () => {
    try {
      toast.loading("Loading branches...");
      const response = await axiosWrapper.get(`/branch`, {
        headers: {
          Authorization: `Bearer ${userToken}`,
        },
      });
      if (response.data.success) {
        setBranches(response.data.data);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      if (error.response?.status === 404) {
        setBranches([]);
      } else {
        console.error(error);
        toast.error(error.response?.data?.message || "Error fetching branches");
      }
    } finally {
      toast.dismiss();
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchParams((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const searchStudents = async (e) => {
    e.preventDefault();

    if (
      !searchParams.enrollmentNo &&
      !searchParams.name &&
      !searchParams.semester &&
      !searchParams.branch
    ) {
      toast.error("Please select at least one filter");
      return;
    }

    setDataLoading(true);
    setHasSearched(true);
    toast.loading("Searching students...");
    try {
      const response = await axiosWrapper.post(
        `/student/search`,
        searchParams,
        {
          headers: { Authorization: `Bearer ${userToken}` },
        }
      );

      toast.dismiss();
      if (response.data.success) {
        if (response.data.data.length === 0) {
          setStudents([]);
        } else {
          toast.success("Students found!");
          setStudents(response.data.data);
        }
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.dismiss();
      setStudents([]);
      toast.error(error.response?.data?.message || "Error searching students");
    } finally {
      setDataLoading(false);
    }
  };

  const handleFormInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleEmergencyContactChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      emergencyContact: {
        ...prev.emergencyContact,
        [field]: value,
      },
    }));
  };

  const addStudentHandler = async () => {
    try {
      toast.loading(isEditing ? "Updating Student" : "Adding Student");
      const headers = {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${userToken}`,
      };

      const formDataToSend = new FormData();
      for (const key in formData) {
        if (key === "emergencyContact") {
          for (const subKey in formData.emergencyContact) {
            formDataToSend.append(
              `emergencyContact[${subKey}]`,
              formData.emergencyContact[subKey]
            );
          }
        } else {
          formDataToSend.append(key, formData[key]);
        }
      }

      if (file) {
        formDataToSend.append("file", file);
      }

      let response;
      if (isEditing) {
        response = await axiosWrapper.patch(
          `/student/${selectedStudentId}`,
          formDataToSend,
          {
            headers,
          }
        );
      } else {
        response = await axiosWrapper.post(
          `/student/register`,
          formDataToSend,
          {
            headers,
          }
        );
      }

      toast.dismiss();
      if (response.data.success) {
        if (!isEditing) {
          toast.success(
            `Student created successfully! Default password: student123`
          );
        } else {
          toast.success(response.data.message);
        }
        resetForm();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.dismiss();
      toast.error(error.response?.data?.message || "Error");
    }
  };

  const deleteStudentHandler = (id) => {
    setIsDeleteConfirmOpen(true);
    setSelectedStudentId(id);
  };

  const editStudentHandler = (student) => {
    setFormData({
      firstName: student.firstName || "",
      middleName: student.middleName || "",
      lastName: student.lastName || "",
      phone: student.phone || "",
      semester: student.semester || "",
      branchId: student.branchId?._id || "",
      gender: student.gender || "",
      dob: student.dob?.split("T")[0] || "",
      address: student.address || "",
      city: student.city || "",
      state: student.state || "",
      pincode: student.pincode || "",
      country: student.country || "",
      profile: student.profile || "",
      status: student.status || "active",
      bloodGroup: student.bloodGroup || "",
      password: student.password || "student123", // Keep existing password or default
      emergencyContact: {
        name: student.emergencyContact?.name || "",
        relationship: student.emergencyContact?.relationship || "",
        phone: student.emergencyContact?.phone || "",
      },
    });
    setSelectedStudentId(student._id);
    setIsEditing(true);
    setShowAddForm(true);
  };

  const confirmDelete = async () => {
    try {
      toast.loading("Deleting Student");
      const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${userToken}`,
      };
      const response = await axiosWrapper.delete(
        `/student/${selectedStudentId}`,
        {
          headers,
        }
      );
      toast.dismiss();
      if (response.data.success) {
        toast.success("Student has been deleted successfully");
        setIsDeleteConfirmOpen(false);
        searchStudents({ preventDefault: () => {} });
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.dismiss();
      toast.error(error.response?.data?.message || "Error");
    }
  };

  const resetForm = () => {
    setFormData({
      firstName: "",
      middleName: "",
      lastName: "",
      phone: "",
      semester: "",
      branchId: "",
      gender: "",
      dob: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
      country: "",
      profile: "",
      status: "active",
      bloodGroup: "",
      password: "student123", // Reset to default password
      emergencyContact: {
        name: "",
        relationship: "",
        phone: "",
      },
    });
    setShowAddForm(false);
    setIsEditing(false);
    setSelectedStudentId(null);
    setFile(null);
  };

  return (
    <Container>
      <Header>
        <Heading title="Student Management" />
        {branches.length > 0 && (
          <CustomButton onClick={() => setShowAddForm(true)}>
            <IoMdAdd className="text-2xl" />
          </CustomButton>
        )}
      </Header>

      {branches.length > 0 && (
        <SearchContainer>
          <SearchForm onSubmit={searchStudents}>
            <SearchGrid>
              <FormField
                label="Enrollment Number"
                type="text"
                name="enrollmentNo"
                value={searchParams.enrollmentNo}
                onChange={(e) => handleInputChange({ target: { name: 'enrollmentNo', value: e.target.value } })}
                placeholder="Enter enrollment number"
              />

              <FormField
                label="Name"
                type="text"
                name="name"
                value={searchParams.name}
                onChange={(e) => handleInputChange({ target: { name: 'name', value: e.target.value } })}
                placeholder="Enter student name"
              />

              <FormField
                label="Semester"
                type="select"
                name="semester"
                value={searchParams.semester}
                onChange={(e) => handleInputChange({ target: { name: 'semester', value: e.target.value } })}
                placeholder="Select Semester"
                options={[1, 2, 3, 4, 5, 6, 7, 8].map(sem => ({ value: sem, label: `Semester ${sem}` }))}
              />

              <FormField
                label="Branch"
                type="select"
                name="branch"
                value={searchParams.branch}
                onChange={(e) => handleInputChange({ target: { name: 'branch', value: e.target.value } })}
                placeholder="Select Branch"
                options={branches?.map(branch => ({ value: branch._id, label: branch.name }))}
              />
            </SearchGrid>

            <SearchButtonContainer>
              <CustomButton
                type="submit"
                disabled={dataLoading}
                variant="primary"
                onClick={(e) => searchStudents(e)}
              >
                {dataLoading ? "Searching..." : "Search"}
              </CustomButton>
            </SearchButtonContainer>
          </SearchForm>

          {!hasSearched && (
            <NoSearchMessage>
              <NoSearchImage
                src="/assets/filter.svg"
                alt="Select filters"
              />
              Please select at least one filter to search students
            </NoSearchMessage>
          )}

          {hasSearched && students.length === 0 && (
            <NoData title="No students found" />
          )}

          {students && students.length > 0 && (
            <ResultsContainer>
              <ResultsTitle>Search Results</ResultsTitle>
              <DataTable
                headers={["Profile", "Name", "E. No", "Semester", "Branch", "Email", "Actions"]}
                data={students}
                renderRow={(student, index) => (
                  <TableRow key={student._id}>
                    <TableDataCell>
                      <img
                        src={`${process.env.REACT_APP_MEDIA_LINK}/${student.profile}`}
                        alt={`${student.firstName}'s profile`}
                        style={{
                          width: '3rem',
                          height: '3rem',
                          objectFit: 'cover',
                          borderRadius: '50%'
                        }}
                        onError={(e) => {
                          e.target.src =
                            "https://images.unsplash.com/photo-1744315900478-fa44dc6a4e89?q=80&w=3087&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
                        }}
                      />
                    </TableDataCell>
                    <TableDataCell>
                      {student.firstName} {student.middleName} {" "}
                      {student.lastName}
                    </TableDataCell>
                    <TableDataCell>{student.enrollmentNo}</TableDataCell>
                    <TableDataCell>{student.semester}</TableDataCell>
                    <TableDataCell>{student.branchId?.name}</TableDataCell>
                    <TableDataCell>{student.email}</TableDataCell>
                    <TableDataCell>
                      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem' }}>
                        <CustomButton
                          variant="secondary"
                          style={{ padding: '0.5rem' }}
                          onClick={() => editStudentHandler(student)}
                        >
                          <MdEdit />
                        </CustomButton>
                        <CustomButton
                          variant="danger"
                          style={{ padding: '0.5rem' }}
                          onClick={() => deleteStudentHandler(student._id)}
                        >
                          <MdOutlineDelete />
                        </CustomButton>
                      </div>
                    </TableDataCell>
                  </TableRow>
                )}
              />
            </ResultsContainer>
          )}
        </SearchContainer>
      )}

      {branches.length == 0 && (
        <WarningContainer>
          <CgDanger style={{ width: '4rem', height: '4rem', color: '#eab308', marginBottom: '1rem' }} />
          <WarningText>
            Please add branches before adding a student.
          </WarningText>
        </WarningContainer>
      )}

      {showAddForm && (
        <Modal
          isOpen={showAddForm}
          onClose={resetForm}
          title={isEditing ? "Edit Student" : "Add New Student"}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              addStudentHandler();
            }}
          >
            <FormGrid>
              <FormField
                label="First Name"
                type="text"
                value={formData.firstName}
                onChange={(e) => handleFormInputChange("firstName", e.target.value)}
                required
              />

              <FormField
                label="Middle Name"
                type="text"
                value={formData.middleName}
                onChange={(e) => handleFormInputChange("middleName", e.target.value)}
              />

              <FormField
                label="Last Name"
                type="text"
                value={formData.lastName}
                onChange={(e) => handleFormInputChange("lastName", e.target.value)}
                required
              />

              <FormField
                label="Phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleFormInputChange("phone", e.target.value)}
                required
              />

              <FormField
                label="Semester"
                type="select"
                value={formData.semester}
                onChange={(e) => handleFormInputChange("semester", e.target.value)}
                placeholder="Select Semester"
                required
                options={[1, 2, 3, 4, 5, 6, 7, 8].map(sem => ({ value: sem, label: `Semester ${sem}` }))}
              />

              <FormField
                label="Branch"
                type="select"
                value={formData.branchId}
                onChange={(e) => handleFormInputChange("branchId", e.target.value)}
                placeholder="Select Branch"
                required
                options={branches?.map(branch => ({ value: branch._id, label: branch.name }))}
              />

              <FormField
                label="Gender"
                type="select"
                value={formData.gender}
                onChange={(e) => handleFormInputChange("gender", e.target.value)}
                placeholder="Select Gender"
                required
                options={[{ value: 'male', label: 'Male' }, { value: 'female', label: 'Female' }, { value: 'other', label: 'Other' }]}
              />

              <FormField
                label="Date of Birth"
                type="date"
                value={formData.dob}
                onChange={(e) => handleFormInputChange("dob", e.target.value)}
                required
              />

              <FormField
                label="Address"
                type="text"
                value={formData.address}
                onChange={(e) => handleFormInputChange("address", e.target.value)}
                required
              />

              <FormField
                label="City"
                type="text"
                value={formData.city}
                onChange={(e) => handleFormInputChange("city", e.target.value)}
                required
              />

              <FormField
                label="State"
                type="text"
                value={formData.state}
                onChange={(e) => handleFormInputChange("state", e.target.value)}
                required
              />

              <FormField
                label="Pincode"
                type="text"
                value={formData.pincode}
                onChange={(e) => handleFormInputChange("pincode", e.target.value)}
                required
              />

              <FormField
                label="Country"
                type="text"
                value={formData.country}
                onChange={(e) => handleFormInputChange("country", e.target.value)}
                required
              />

              <FormField
                label="Blood Group"
                type="select"
                value={formData.bloodGroup}
                onChange={(e) => handleFormInputChange("bloodGroup", e.target.value)}
                placeholder="Select Blood Group"
                options={['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(bg => ({ value: bg, label: bg }))}
              />

              <FormField
                label="Login Password"
                type="password"
                value={formData.password}
                onChange={(e) => handleFormInputChange("password", e.target.value)}
                placeholder="Enter login password (default: student123)"
                required
              />

              <FormField
                label="Emergency Contact Name"
                type="text"
                value={formData.emergencyContact.name}
                onChange={(e) => handleFormInputChange("emergencyContact.name", e.target.value)}
                required
              />

              <FormField
                label="Emergency Contact Relationship"
                type="text"
                value={formData.emergencyContact.relationship}
                onChange={(e) => handleFormInputChange("emergencyContact.relationship", e.target.value)}
                required
              />

              <FormField
                label="Emergency Contact Phone"
                type="tel"
                value={formData.emergencyContact.phone}
                onChange={(e) => handleFormInputChange("emergencyContact.phone", e.target.value)}
                required
              />
            </FormGrid>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
              <CustomButton onClick={resetForm} variant="secondary">
                Cancel
              </CustomButton>
              <CustomButton type="submit" variant="primary">
                {isEditing ? "Update Student" : "Add Student"}
              </CustomButton>
            </div>
          </form>
        </Modal>
      )}

      <DeleteConfirm
        isOpen={isDeleteConfirmOpen}
        onClose={() => setIsDeleteConfirmOpen(false)}
        onConfirm={confirmDelete}
        message="Are you sure you want to delete this student? This action cannot be undone."
      />
    </Container>
  );
};

export default Student;
