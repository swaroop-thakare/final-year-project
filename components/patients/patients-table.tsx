"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2, Eye, FileText, Phone, Mail } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import PatientDetailModal from "./patient-detail-modal"

interface Patient {
  id: string
  mrn: string // Medical Record Number
  name: string
  age: number
  gender: string
  phone: string
  email?: string
  address?: string
  dob?: string
  insurance?: {
    provider: string
    policyNumber: string
    groupNumber?: string
  }
  allergies?: string[]
  conditions?: string[]
  medications?: string[]
  lastVisit: string
  admissionStatus: "Admitted" | "Discharged" | "Outpatient" | "Emergency"
  department?: string
  bedNumber?: string
  primaryPhysician?: string
}

export default function PatientsTable() {
  const [patients, setPatients] = useState<Patient[]>([
    {
      id: "P001",
      mrn: "MRN-789456",
      name: "John M. Thompson",
      age: 45,
      gender: "Male",
      phone: "+1 (555) 123-4567",
      email: "john.thompson@email.com",
      address: "123 Maple Street, Springfield, IL 62701",
      dob: "1979-03-15",
      insurance: {
        provider: "BlueCross BlueShield",
        policyNumber: "BCBS-789456123",
        groupNumber: "GRP-001234",
      },
      allergies: ["Penicillin", "Latex"],
      conditions: ["Hypertension", "Type 2 Diabetes"],
      medications: ["Lisinopril 10mg", "Metformin 500mg"],
      lastVisit: "2024-11-08",
      admissionStatus: "Admitted",
      department: "Cardiology",
      bedNumber: "ICU-205",
      primaryPhysician: "Dr. Sarah Johnson",
    },
    {
      id: "P002",
      mrn: "MRN-789455",
      name: "Maria Garcia",
      age: 32,
      gender: "Female",
      phone: "+1 (555) 234-5678",
      email: "maria.garcia@email.com",
      address: "456 Oak Avenue, Springfield, IL 62702",
      dob: "1992-07-22",
      insurance: {
        provider: "Aetna",
        policyNumber: "AET-456789012",
      },
      allergies: ["Aspirin"],
      conditions: ["Asthma"],
      medications: ["Albuterol Inhaler"],
      lastVisit: "2024-11-08",
      admissionStatus: "Emergency",
      department: "Emergency Department",
      bedNumber: "ER-12",
      primaryPhysician: "Dr. Michael Chen",
    },
    {
      id: "P003",
      mrn: "MRN-789454",
      name: "Robert Kim",
      age: 68,
      gender: "Male",
      phone: "+1 (555) 345-6789",
      email: "robert.kim@email.com",
      address: "789 Pine Road, Springfield, IL 62703",
      dob: "1956-11-08",
      insurance: {
        provider: "Medicare",
        policyNumber: "MED-123456789",
      },
      allergies: ["Sulfa drugs"],
      conditions: ["Post-operative recovery"],
      medications: ["Oxycodone 5mg", "Ibuprofen 600mg"],
      lastVisit: "2024-11-08",
      admissionStatus: "Admitted",
      department: "General Surgery",
      bedNumber: "GS-304",
      primaryPhysician: "Dr. James Wilson",
    },
    {
      id: "P004",
      mrn: "MRN-789453",
      name: "Sarah Williams",
      age: 28,
      gender: "Female",
      phone: "+1 (555) 456-7890",
      email: "sarah.williams@email.com",
      address: "321 Elm Street, Springfield, IL 62704",
      dob: "1996-05-10",
      insurance: {
        provider: "UnitedHealthcare",
        policyNumber: "UHC-987654321",
      },
      allergies: [],
      conditions: ["Labor & Delivery"],
      medications: [],
      lastVisit: "2024-11-08",
      admissionStatus: "Admitted",
      department: "Maternity",
      bedNumber: "MAT-401",
      primaryPhysician: "Dr. Emily Rodriguez",
    },
    {
      id: "P005",
      mrn: "MRN-789452",
      name: "David Lee",
      age: 52,
      gender: "Male",
      phone: "+1 (555) 567-8901",
      email: "david.lee@email.com",
      address: "654 Cedar Lane, Springfield, IL 62705",
      dob: "1972-09-25",
      insurance: {
        provider: "Cigna",
        policyNumber: "CIG-456123789",
      },
      allergies: ["Peanuts", "Shellfish"],
      conditions: ["Chronic Back Pain"],
      medications: ["Gabapentin 300mg"],
      lastVisit: "2024-11-07",
      admissionStatus: "Outpatient",
      department: "Orthopedics",
      primaryPhysician: "Dr. James Wilson",
    },
    {
      id: "P006",
      mrn: "MRN-789451",
      name: "Jennifer Martinez",
      age: 38,
      gender: "Female",
      phone: "+1 (555) 678-9012",
      email: "jennifer.martinez@email.com",
      address: "987 Birch Street, Springfield, IL 62706",
      dob: "1986-04-18",
      insurance: {
        provider: "Humana",
        policyNumber: "HUM-789123456",
      },
      allergies: ["Iodine"],
      conditions: ["Thyroid Disorder"],
      medications: ["Levothyroxine 75mcg"],
      lastVisit: "2024-11-08",
      admissionStatus: "Outpatient",
      department: "Endocrinology",
      primaryPhysician: "Dr. Lisa Anderson",
    },
    {
      id: "P007",
      mrn: "MRN-789450",
      name: "William Chen",
      age: 71,
      gender: "Male",
      phone: "+1 (555) 789-0123",
      email: "william.chen@email.com",
      address: "147 Walnut Avenue, Springfield, IL 62707",
      dob: "1953-08-30",
      insurance: {
        provider: "Medicare",
        policyNumber: "MED-987654321",
      },
      allergies: ["Codeine"],
      conditions: ["COPD", "Hypertension"],
      medications: ["Albuterol Inhaler", "Lisinopril 10mg"],
      lastVisit: "2024-11-08",
      admissionStatus: "Admitted",
      department: "Pulmonology",
      bedNumber: "PUL-502",
      primaryPhysician: "Dr. Michael Chen",
    },
    {
      id: "P008",
      mrn: "MRN-789449",
      name: "Amanda Taylor",
      age: 29,
      gender: "Female",
      phone: "+1 (555) 890-1234",
      email: "amanda.taylor@email.com",
      address: "258 Spruce Drive, Springfield, IL 62708",
      dob: "1995-12-05",
      insurance: {
        provider: "BlueCross BlueShield",
        policyNumber: "BCBS-321654987",
      },
      allergies: [],
      conditions: ["Pregnancy - 32 weeks"],
      medications: ["Prenatal Vitamins"],
      lastVisit: "2024-11-08",
      admissionStatus: "Admitted",
      department: "Maternity",
      bedNumber: "MAT-402",
      primaryPhysician: "Dr. Emily Rodriguez",
    },
    {
      id: "P009",
      mrn: "MRN-789448",
      name: "Christopher Brown",
      age: 44,
      gender: "Male",
      phone: "+1 (555) 901-2345",
      email: "christopher.brown@email.com",
      address: "369 Ash Court, Springfield, IL 62709",
      dob: "1980-01-20",
      insurance: {
        provider: "Aetna",
        policyNumber: "AET-654321987",
      },
      allergies: ["Latex"],
      conditions: ["Appendicitis - Post-Op"],
      medications: ["Oxycodone 5mg", "Ciprofloxacin 500mg"],
      lastVisit: "2024-11-08",
      admissionStatus: "Admitted",
      department: "General Surgery",
      bedNumber: "GS-305",
      primaryPhysician: "Dr. James Wilson",
    },
    {
      id: "P010",
      mrn: "MRN-789447",
      name: "Michelle White",
      age: 56,
      gender: "Female",
      phone: "+1 (555) 012-3456",
      email: "michelle.white@email.com",
      address: "741 Poplar Street, Springfield, IL 62710",
      dob: "1968-06-14",
      insurance: {
        provider: "UnitedHealthcare",
        policyNumber: "UHC-147258369",
      },
      allergies: ["Sulfa drugs", "Penicillin"],
      conditions: ["Rheumatoid Arthritis"],
      medications: ["Methotrexate 15mg", "Folic Acid 1mg"],
      lastVisit: "2024-11-07",
      admissionStatus: "Outpatient",
      department: "Rheumatology",
      primaryPhysician: "Dr. Sarah Johnson",
    },
    {
      id: "P011",
      mrn: "MRN-789446",
      name: "Daniel Anderson",
      age: 35,
      gender: "Male",
      phone: "+1 (555) 123-4567",
      email: "daniel.anderson@email.com",
      address: "852 Hickory Lane, Springfield, IL 62711",
      dob: "1989-09-22",
      insurance: {
        provider: "Cigna",
        policyNumber: "CIG-258369147",
      },
      allergies: ["Shellfish"],
      conditions: ["Fractured Wrist"],
      medications: ["Ibuprofen 600mg"],
      lastVisit: "2024-11-08",
      admissionStatus: "Emergency",
      department: "Emergency Department",
      bedNumber: "ER-13",
      primaryPhysician: "Dr. Michael Chen",
    },
    {
      id: "P012",
      mrn: "MRN-789445",
      name: "Patricia Davis",
      age: 63,
      gender: "Female",
      phone: "+1 (555) 234-5678",
      email: "patricia.davis@email.com",
      address: "963 Magnolia Way, Springfield, IL 62712",
      dob: "1961-03-08",
      insurance: {
        provider: "Medicare",
        policyNumber: "MED-369147258",
      },
      allergies: ["Aspirin"],
      conditions: ["Heart Failure", "Atrial Fibrillation"],
      medications: ["Digoxin 0.25mg", "Warfarin 5mg"],
      lastVisit: "2024-11-08",
      admissionStatus: "Admitted",
      department: "Cardiology",
      bedNumber: "ICU-206",
      primaryPhysician: "Dr. Sarah Johnson",
    },
    {
      id: "P013",
      mrn: "MRN-789444",
      name: "James Wilson",
      age: 41,
      gender: "Male",
      phone: "+1 (555) 345-6789",
      email: "james.wilson@email.com",
      address: "159 Sycamore Drive, Springfield, IL 62713",
      dob: "1983-11-15",
      insurance: {
        provider: "BlueCross BlueShield",
        policyNumber: "BCBS-741852963",
      },
      allergies: [],
      conditions: ["Migraine Headaches"],
      medications: ["Sumatriptan 50mg"],
      lastVisit: "2024-11-06",
      admissionStatus: "Outpatient",
      department: "Neurology",
      primaryPhysician: "Dr. Sarah Johnson",
    },
    {
      id: "P014",
      mrn: "MRN-789443",
      name: "Linda Moore",
      age: 58,
      gender: "Female",
      phone: "+1 (555) 456-7890",
      email: "linda.moore@email.com",
      address: "357 Chestnut Street, Springfield, IL 62714",
      dob: "1966-07-28",
      insurance: {
        provider: "Aetna",
        policyNumber: "AET-852963741",
      },
      allergies: ["Penicillin", "Sulfa"],
      conditions: ["Osteoporosis"],
      medications: ["Alendronate 70mg", "Calcium 1000mg"],
      lastVisit: "2024-11-05",
      admissionStatus: "Outpatient",
      department: "Endocrinology",
      primaryPhysician: "Dr. Lisa Anderson",
    },
    {
      id: "P015",
      mrn: "MRN-789442",
      name: "Thomas Jackson",
      age: 49,
      gender: "Male",
      phone: "+1 (555) 567-8901",
      email: "thomas.jackson@email.com",
      address: "468 Willow Road, Springfield, IL 62715",
      dob: "1975-02-12",
      insurance: {
        provider: "Humana",
        policyNumber: "HUM-963741852",
      },
      allergies: ["Latex"],
      conditions: ["Type 1 Diabetes"],
      medications: ["Insulin Glargine 20 units", "Insulin Lispro as needed"],
      lastVisit: "2024-11-08",
      admissionStatus: "Admitted",
      department: "Endocrinology",
      bedNumber: "END-601",
      primaryPhysician: "Dr. Lisa Anderson",
    },
    {
      id: "P016",
      mrn: "MRN-789441",
      name: "Barbara Harris",
      age: 67,
      gender: "Female",
      phone: "+1 (555) 678-9012",
      email: "barbara.harris@email.com",
      address: "579 Cypress Avenue, Springfield, IL 62716",
      dob: "1957-10-03",
      insurance: {
        provider: "Medicare",
        policyNumber: "MED-147852369",
      },
      allergies: ["Codeine"],
      conditions: ["Chronic Kidney Disease", "Hypertension"],
      medications: ["Lisinopril 10mg", "Furosemide 40mg"],
      lastVisit: "2024-11-07",
      admissionStatus: "Outpatient",
      department: "Nephrology",
      primaryPhysician: "Dr. Sarah Johnson",
    },
    {
      id: "P017",
      mrn: "MRN-789440",
      name: "Richard Clark",
      age: 55,
      gender: "Male",
      phone: "+1 (555) 789-0123",
      email: "richard.clark@email.com",
      address: "680 Juniper Lane, Springfield, IL 62717",
      dob: "1969-05-19",
      insurance: {
        provider: "UnitedHealthcare",
        policyNumber: "UHC-258741963",
      },
      allergies: ["Penicillin"],
      conditions: ["Prostate Cancer - Monitoring"],
      medications: ["Bicalutamide 50mg"],
      lastVisit: "2024-11-04",
      admissionStatus: "Outpatient",
      department: "Oncology",
      primaryPhysician: "Dr. Sarah Johnson",
    },
    {
      id: "P018",
      mrn: "MRN-789439",
      name: "Susan Lewis",
      age: 33,
      gender: "Female",
      phone: "+1 (555) 890-1234",
      email: "susan.lewis@email.com",
      address: "791 Fir Street, Springfield, IL 62718",
      dob: "1991-08-25",
      insurance: {
        provider: "Cigna",
        policyNumber: "CIG-369852147",
      },
      allergies: ["Peanuts"],
      conditions: ["Anxiety Disorder"],
      medications: ["Sertraline 100mg"],
      lastVisit: "2024-11-06",
      admissionStatus: "Outpatient",
      department: "Psychiatry",
      primaryPhysician: "Dr. Emily Rodriguez",
    },
    {
      id: "P019",
      mrn: "MRN-789438",
      name: "Joseph Walker",
      age: 60,
      gender: "Male",
      phone: "+1 (555) 901-2345",
      email: "joseph.walker@email.com",
      address: "802 Redwood Court, Springfield, IL 62719",
      dob: "1964-12-07",
      insurance: {
        provider: "Medicare",
        policyNumber: "MED-741963258",
      },
      allergies: ["Aspirin"],
      conditions: ["Stroke Recovery"],
      medications: ["Aspirin 81mg", "Atorvastatin 40mg"],
      lastVisit: "2024-11-08",
      admissionStatus: "Admitted",
      department: "Neurology",
      bedNumber: "NEU-701",
      primaryPhysician: "Dr. Sarah Johnson",
    },
    {
      id: "P020",
      mrn: "MRN-789437",
      name: "Nancy Hall",
      age: 46,
      gender: "Female",
      phone: "+1 (555) 012-3456",
      email: "nancy.hall@email.com",
      address: "913 Sequoia Drive, Springfield, IL 62720",
      dob: "1978-04-16",
      insurance: {
        provider: "BlueCross BlueShield",
        policyNumber: "BCBS-852147369",
      },
      allergies: ["Iodine"],
      conditions: ["Gallbladder Removal - Post-Op"],
      medications: ["Oxycodone 5mg", "Metronidazole 500mg"],
      lastVisit: "2024-11-08",
      admissionStatus: "Admitted",
      department: "General Surgery",
      bedNumber: "GS-306",
      primaryPhysician: "Dr. James Wilson",
    },
  ])

  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null)
  const [detailModalOpen, setDetailModalOpen] = useState(false)
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null)
  const [formData, setFormData] = useState<Partial<Patient>>({})

  const handleDelete = (id: string) => {
    setPatients(patients.filter((p) => p.id !== id))
    setDeleteId(null)
  }

  const handleViewDetails = (patient: Patient) => {
    setSelectedPatient(patient)
    setDetailModalOpen(true)
  }

  const handleEdit = (patient: Patient) => {
    setEditingPatient(patient)
    setFormData(patient)
  }

  const handleSave = () => {
    if (editingPatient && formData.name) {
      setPatients(patients.map((p) => (p.id === editingPatient.id ? { ...p, ...formData } : p)))
      setEditingPatient(null)
      setFormData({})
    }
  }

  const getStatusBadge = (status: Patient["admissionStatus"]) => {
    const variants = {
      Admitted: "default",
      Discharged: "secondary",
      Outpatient: "outline",
      Emergency: "destructive",
    } as const

    return (
      <Badge variant={variants[status]} className="text-xs">
        {status}
      </Badge>
    )
  }

  return (
    <>
      <Card className="border-gray-200 bg-white">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead className="text-xs font-semibold text-gray-700">MRN</TableHead>
                  <TableHead className="text-xs font-semibold text-gray-700">Patient Name</TableHead>
                  <TableHead className="text-xs font-semibold text-gray-700">Age/Gender</TableHead>
                  <TableHead className="text-xs font-semibold text-gray-700">Contact</TableHead>
                  <TableHead className="text-xs font-semibold text-gray-700">Insurance</TableHead>
                  <TableHead className="text-xs font-semibold text-gray-700">Status</TableHead>
                  <TableHead className="text-xs font-semibold text-gray-700">Department</TableHead>
                  <TableHead className="text-xs font-semibold text-gray-700">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {patients.map((patient) => (
                  <TableRow key={patient.id} className="hover:bg-gray-50 transition-colors">
                    <TableCell className="font-mono text-xs text-gray-600">{patient.mrn}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-sm">{patient.name}</p>
                        {patient.bedNumber && (
                          <p className="text-xs text-muted-foreground">Bed: {patient.bedNumber}</p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-xs">
                      {patient.age} {patient.gender.charAt(0)}
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Phone className="w-3 h-3" />
                          {patient.phone}
                        </div>
                        {patient.email && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Mail className="w-3 h-3" />
                            {patient.email}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-xs">
                      {patient.insurance ? (
                        <div>
                          <p className="font-medium">{patient.insurance.provider}</p>
                          <p className="text-muted-foreground text-xs">{patient.insurance.policyNumber}</p>
                        </div>
                      ) : (
                        <span className="text-muted-foreground">No insurance</span>
                      )}
                    </TableCell>
                    <TableCell>{getStatusBadge(patient.admissionStatus)}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {patient.department || "N/A"}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewDetails(patient)}
                          title="View Details"
                          className="h-8 w-8 p-0"
                        >
                          <Eye className="w-4 h-4 text-teal-600" />
                        </Button>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEdit(patient)}
                              title="Edit"
                              className="h-8 w-8 p-0"
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>Edit Patient Information</DialogTitle>
                              <DialogDescription>Update patient medical record</DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 max-h-[60vh] overflow-y-auto">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="text-sm font-medium mb-1 block">Full Name</label>
                                  <Input
                                    value={formData.name || ""}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="Full Name"
                                  />
                                </div>
                                <div>
                                  <label className="text-sm font-medium mb-1 block">MRN</label>
                                  <Input
                                    value={formData.mrn || ""}
                                    onChange={(e) => setFormData({ ...formData, mrn: e.target.value })}
                                    placeholder="Medical Record Number"
                                    className="font-mono"
                                  />
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="text-sm font-medium mb-1 block">Phone</label>
                                  <Input
                                    value={formData.phone || ""}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    placeholder="Phone Number"
                                  />
                                </div>
                                <div>
                                  <label className="text-sm font-medium mb-1 block">Email</label>
                                  <Input
                                    value={formData.email || ""}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    placeholder="Email Address"
                                    type="email"
                                  />
                                </div>
                              </div>
                              <Button onClick={handleSave} className="w-full bg-teal-600 hover:bg-teal-700 text-white">
                                Save Changes
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                        <AlertDialog>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-red-600 hover:text-red-700 h-8 w-8 p-0"
                            onClick={() => setDeleteId(patient.id)}
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                          {deleteId === patient.id && (
                            <AlertDialogContent>
                              <AlertDialogTitle>Delete Patient Record</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete {patient.name} (MRN: {patient.mrn})? This action
                                cannot be undone and will permanently remove the patient record from the system.
                              </AlertDialogDescription>
                              <div className="flex gap-3 justify-end">
                                <AlertDialogCancel onClick={() => setDeleteId(null)}>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDelete(patient.id)}
                                  className="bg-red-600 hover:bg-red-700"
                                >
                                  Delete
                                </AlertDialogAction>
                              </div>
                            </AlertDialogContent>
                          )}
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <PatientDetailModal patient={selectedPatient} open={detailModalOpen} onOpenChange={setDetailModalOpen} />
    </>
  )
}
